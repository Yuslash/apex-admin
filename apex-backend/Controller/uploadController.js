import { Client } from "ssh2";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const uploadFile = async (req, res) => {
  const conn = new Client();
  const localPath = req.file.path;

  // Get the new filename from req.body (e.g., challengeLevel)
  const dockerFileName = `${req.body.challengeLevel}.tar`;  // Use challengeLevel or whatever field you want
  const remotePath = `${process.env.REMOTE_PATH}/${dockerFileName}`;

  console.log(`[UPLOAD] Received file: ${req.file.originalname}`);
  console.log(`[UPLOAD] New file name: ${dockerFileName}`);
  console.log(`[UPLOAD] Local path: ${localPath}`);
  console.log(`[UPLOAD] Uploading to: ${remotePath}`);

  conn
    .on("ready", () => {
      console.log("[SSH] Connected to VM");

      conn.sftp((err, sftp) => {
        if (err) {
          console.error("[SFTP] Error:", err);
          fs.unlinkSync(localPath);
          return res.status(500).send("SFTP error");
        }

        sftp.fastPut(localPath, remotePath, {}, (err) => {
          fs.unlinkSync(localPath);
          conn.end();

          if (err) {
            console.error("[UPLOAD] Failed to upload:", err);
            return res.status(500).send("Upload failed");
          }

          console.log("[UPLOAD] File uploaded successfully to VM");
          res.send("File uploaded successfully");
        });
      });
    })
    .on("error", (err) => {
      console.error("[SSH] Connection error:", err);
      res.status(500).send("SSH connection failed");
    })
    .connect({
      host: process.env.SSH_HOST,
      port: process.env.SSH_PORT,
      username: process.env.SSH_USER,
      privateKey: fs.readFileSync(process.env.SSH_PRIVATE_KEY_PATH),
    });
};

export default uploadFile;