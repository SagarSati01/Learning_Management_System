import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ["user", "instructor", "admin"], // role-based access
    default: "user",
  },
  avatar: {
    type: String, // profile picture (Cloudinary link)
    default: "",
  },
  subscription: [
    {
      course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Courses",
      },
      payment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Payment",
      },
      enrolledAt: {
        type: Date,
        default: Date.now,
      },
      progress: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Progress",
      }
    }
  ],
  resetPasswordExpire: Date,
  emailVerified: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ["active", "inactive", "banned"],
    default: "active",
  }
}, { timestamps: true });

const User = mongoose.model("User", schema);
export default User;
