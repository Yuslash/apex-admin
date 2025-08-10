import SftpClient from "ssh2-sftp-client";
import dotenv from "dotenv";
import fs from "fs";
dotenv.config();

const deleteFile = async (req, res) => {
  const filename = req.body.filename;
  const remotePath = `${process.env.REMOTE_PATH}/${filename}`;

  // Log incoming data for debugging
  console.log("Attempting to delete file:", filename);
  console.log("Remote path:", remotePath);

  const sftp = new SftpClient();

  try {
    // Attempt to connect to SFTP server
    await sftp.connect({
      host: process.env.SSH_HOST,
      port: process.env.SSH_PORT,
      username: process.env.SSH_USER,
      privateKey: fs.readFileSync(process.env.SSH_PRIVATE_KEY_PATH),
    });

    // Check if the file exists before trying to delete
    const fileExists = await sftp.exists(remotePath);
    if (!fileExists) {
      return res.status(404).send("File not found on the remote server");
    }

    // Delete the file
    await sftp.delete(remotePath);

    // End the SFTP connection
    await sftp.end();

    return res.send("File deleted successfully");
  } catch (err) {
    // Log the error to server logs for debugging
    console.error("Error during file deletion:", err);

    // Return detailed error message to the client
    return res.status(500).send(`Deletion failed: ${err.message}`);
  }
};

export default deleteFile;