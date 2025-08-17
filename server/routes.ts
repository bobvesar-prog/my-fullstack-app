import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { CSharpMinecraftTools } from "./services/csharp-minecraft-tools";
import { insertProcessedFileSchema } from "@shared/schema";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize C# encryptor
  await CSharpMinecraftTools.initialize();
  console.log('C# encryption system initialized');
  // iOS Porting endpoint
  app.post("/api/tools/ios-porting", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      if (!req.file.originalname.endsWith('.zip')) {
        return res.status(400).json({ error: "Only ZIP files are allowed" });
      }

      // Create processing record
      const processedFile = await storage.createProcessedFile({
        originalName: req.file.originalname,
        processedName: `ios_ported_${req.file.originalname}`,
        fileType: 'ios-porting',
        status: 'processing',
        metadata: { originalSize: req.file.size }
      });

      try {
        // Process the file using exact C# encryption logic
        const processedBuffer = await CSharpMinecraftTools.portToIos(req.file.buffer, req.file.originalname);
        
        // Update status to completed
        await storage.updateProcessedFileStatus(processedFile.id, 'completed', {
          ...(processedFile.metadata && typeof processedFile.metadata === 'object' ? processedFile.metadata : {}),
          processedSize: processedBuffer.length
        });

        // Send the processed file
        res.set({
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="${processedFile.processedName}"`,
          'Content-Length': processedBuffer.length.toString()
        });
        
        res.send(processedBuffer);
      } catch (error) {
        // Update status to failed
        await storage.updateProcessedFileStatus(processedFile.id, 'failed', {
          ...(processedFile.metadata && typeof processedFile.metadata === 'object' ? processedFile.metadata : {}),
          error: error instanceof Error ? error.message : 'Processing failed'
        });
        
        throw error;
      }
    } catch (error) {
      console.error('iOS porting error:', error);
      res.status(500).json({ 
        error: "Failed to process iOS porting",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Custom Cape endpoint
  app.post("/api/tools/custom-cape", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      if (!req.file.mimetype.startsWith('image/png')) {
        return res.status(400).json({ error: "Only PNG files are allowed" });
      }

      const template = req.body.template || '15th Anniversary';

      // Create processing record
      const processedFile = await storage.createProcessedFile({
        originalName: req.file.originalname,
        processedName: `custom_cape_${template.toLowerCase().replace(/\s+/g, '_')}.zip`,
        fileType: 'custom-cape',
        status: 'processing',
        metadata: { template, originalSize: req.file.size }
      });

      try {
        // Process the file using C# implementation
        const processedBuffer = await CSharpMinecraftTools.createCustomCape(req.file.buffer, template);
        
        // Update status to completed
        await storage.updateProcessedFileStatus(processedFile.id, 'completed', {
          ...(processedFile.metadata && typeof processedFile.metadata === 'object' ? processedFile.metadata : {}),
          processedSize: processedBuffer.length
        });

        // Send the processed file
        res.set({
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="${processedFile.processedName}"`,
          'Content-Length': processedBuffer.length.toString()
        });
        
        res.send(processedBuffer);
      } catch (error) {
        // Update status to failed
        await storage.updateProcessedFileStatus(processedFile.id, 'failed', {
          ...(processedFile.metadata && typeof processedFile.metadata === 'object' ? processedFile.metadata : {}),
          error: error instanceof Error ? error.message : 'Processing failed'
        });
        
        throw error;
      }
    } catch (error) {
      console.error('Custom cape error:', error);
      res.status(500).json({ 
        error: "Failed to process custom cape",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Multiple Personas endpoint
  app.post("/api/tools/multiple-personas", upload.fields([
    { name: 'packFile', maxCount: 1 },
    { name: 'cacheFile', maxCount: 1 }
  ]), async (req, res) => {
    try {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      
      if (!files.packFile || !files.cacheFile) {
        return res.status(400).json({ error: "Both pack and cache files are required" });
      }

      const packFile = files.packFile[0];
      const cacheFile = files.cacheFile[0];

      if (!packFile.originalname.endsWith('.zip')) {
        return res.status(400).json({ error: "Pack file must be a ZIP file" });
      }

      if (!cacheFile.originalname.endsWith('.zip') && !cacheFile.originalname.endsWith('.json')) {
        return res.status(400).json({ error: "Cache file must be a ZIP file or manifest.json file" });
      }

      // Create processing record
      const processedFile = await storage.createProcessedFile({
        originalName: `${packFile.originalname} + ${cacheFile.originalname}`,
        processedName: 'multiple_personas_pack.zip',
        fileType: 'multiple-personas',
        status: 'processing',
        metadata: { 
          packSize: packFile.size,
          cacheSize: cacheFile.size
        }
      });

      try {
        // Process the files using C# implementation - extract manifest.json from cache and override pack manifest
        const processedBuffer = await CSharpMinecraftTools.createMultiplePersonas(
          packFile.buffer, 
          cacheFile.buffer,
          cacheFile.originalname
        );
        
        // Update status to completed
        await storage.updateProcessedFileStatus(processedFile.id, 'completed', {
          ...(processedFile.metadata && typeof processedFile.metadata === 'object' ? processedFile.metadata : {}),
          processedSize: processedBuffer.length
        });

        // Send the processed file
        res.set({
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="${processedFile.processedName}"`,
          'Content-Length': processedBuffer.length.toString()
        });
        
        res.send(processedBuffer);
      } catch (error) {
        // Update status to failed
        await storage.updateProcessedFileStatus(processedFile.id, 'failed', {
          ...(processedFile.metadata && typeof processedFile.metadata === 'object' ? processedFile.metadata : {}),
          error: error instanceof Error ? error.message : 'Processing failed'
        });
        
        throw error;
      }
    } catch (error) {
      console.error('Multiple personas error:', error);
      res.status(500).json({ 
        error: "Failed to process multiple personas",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}