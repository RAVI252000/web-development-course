/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
      name: "url",
      type: "input",
      message: "Enter a URL:",
    },
  ])
  .then(function (answer) {
    const qr_svg = qr.image(answer.url, { type: "svg" });

    qr_svg.pipe(fs.createWriteStream("qr_code.svg"));

    console.log("QR code generated!");
  });