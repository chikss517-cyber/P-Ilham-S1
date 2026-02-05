import multer from 'multer'
import path from 'path'
import express from 'express'
import fs from 'fs'
import randomstring from "randomstring"
import { PrismaClient } from "@prisma/client";
import bodyParser from 'body-parser'
import { fileURLToPath } from 'url'

const app = express()
const prisma = new PrismaClient()
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../frontend/public');
    if (!fs.existsSync(dir)){
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const getFilenames = () => {
      return prisma.event.findMany().then((tipe) => {
        return tipe.map((t) => t.foto);
      });
    };

    const random = randomstring.generate(7);
    const extension = path.extname(file.originalname);
    const filename = path.basename(file.originalname, extension);

    getFilenames().then((filenames) => {
      let newFilename = `${filename}-${random}${extension}`;
      while (filenames.includes(newFilename)) {
        const newRandom = randomstring.generate(7);
        newFilename = `${filename}-${newRandom}${extension}`;
      } 
      cb(null, newFilename);
    });
  }
});

const upload = multer({ storage });

export default upload