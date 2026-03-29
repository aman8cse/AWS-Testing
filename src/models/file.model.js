import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
      trim: true,
    },

    key: {
      type: String,
      required: true,
      unique: true, // S3 object key must be unique
    },

    url: {
      type: String,
      required: true,
    },

    fileType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number, // in bytes
      required: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // future-proof (auth system)
      default: null,
    },

    isPublic: {
      type: Boolean,
      default: false,
    },

    folder: {
      type: String,
      default: "general", // for organizing files later
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt
  }
);

fileSchema.index({ uploadedBy: 1 });

const File = mongoose.model("File", fileSchema);

export default File;