import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Courses",
    required: true,
  },
  certificateUrl: {
    type: String, // PDF stored in Cloudinary/S3
    required: true,
  },
  issuedAt: {
    type: Date,
    default: Date.now,
  }
}, { timestamps: true });

const Certificate = mongoose.model("Certificate", CertificateSchema);
export default Certificate;
