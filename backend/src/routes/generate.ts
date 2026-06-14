import { Router, Request, Response } from "express";
import multer from "multer";
import { fileTypeFromBuffer } from "file-type";
import { aiService } from "../services/aiService";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

router.post(
  "/",
  upload.single("image"),
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: "No image uploaded",
        });
      }

      const style = req.body.style || "modern";
      const language = req.body.language || "es";

      const detectedType = await fileTypeFromBuffer(req.file.buffer);
      const mimeType = detectedType?.mime || req.file.mimetype;

      console.log("file originalname:", req.file.originalname);
      console.log("multer mimetype:", req.file.mimetype);
      console.log("detected mimeType:", mimeType);
      console.log("style:", style);
      console.log("language:", language);

      if (!mimeType || !mimeType.startsWith("image/")) {
        return res.status(400).json({
          success: false,
          error: `Unsupported file type: ${mimeType || "unknown"}`,
        });
      }

      const result = await aiService.generate3DView({
        imageBuffer: req.file.buffer,
        mimeType,
        style,
        language,
      });

      if (!result.isRoom) {
        return res.status(400).json({
          success: false,
          error: result.warning,
          result,
        });
      }

      return res.json({
        success: true,
        result,
      });
    } catch (error) {
      console.error("Generate route error:", error);

      return res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate room transformation",
      });
    }
  }
);

export { router as generateRouter };