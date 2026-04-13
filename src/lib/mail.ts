import Nodemailer from "nodemailer"

const transporter = Nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  }
});



export const sendEmail=async(to:string,subject:string,html:string)=>{
    const mailOptions = {
  from:`RYDEX <${process.env.EMAIL}>`,
  to,
  subject,
  html
};
   try {
    transporter.sendMail(mailOptions);
   } catch (error) {
    
   }
}


