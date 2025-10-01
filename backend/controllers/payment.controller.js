import crypto from "crypto";
import { instance } from "../index.js";

import TryCatch from "../lib/TryCatch.js";
import Courses from "../models/courses.model.js";
import User from "../models/user.model.js";
import Payment from "../models/payment.model.js";
import Progress from "../models/progress.model.js";

export const checkout = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id);
  const course = await Courses.findById(req.params.id);

  console.log("Checkout hit", req.user, req.params.id);

  if (user.subscription.some(s => String(s.course) === String(course._id))) {
    return res.status(400).json({ message: "You already enrolled in this course" });
  }


  const options = {
    amount: Number(course.price *100),
    currency: "INR",
  };

  const order = await instance.orders.create(options);
  res.status(201).json({ order, course });
});

export const paymentVerification = TryCatch(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.Razorpay_Secret)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ message: "Payment Failed" });
  }

  const course = await Courses.findById(req.params.id);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  // ✅ Create Payment document FIRST
  const paymentDoc = await Payment.create({
    user: req.user._id,
    course: course._id,
    amount: Number(course.price ),
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    status: "success",
  });

  // ✅ Create Progress document
  const progressDoc = await Progress.create({
    course: course._id,
    completedLectures: [],
    user: req.user._id,
  });

  // ✅ Update user subscription
  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    {
      $push: {
        subscription: {
          course: course._id,
          payment: paymentDoc._id,   // <--- Now guaranteed defined
          enrolledAt: new Date(),
          progress: progressDoc._id,
        },
      },
    },
    { new: true, runValidators: true }
  );

  console.log("✅ Payment saved:", paymentDoc);
  console.log("✅ Progress saved:", progressDoc);
  console.log("✅ User subscription updated:", updatedUser.subscription);

  res.status(200).json({ message: "Course purchased successfully" });
});

