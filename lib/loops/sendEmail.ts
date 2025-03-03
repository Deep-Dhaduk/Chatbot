import axios from "axios";


export const sendResetPasswordEmail = async (userEmail: string, resetToken: string) => {
  try {
    const response = await axios.post(
      'https://app.loops.so/api/v1/transactional', {
      "transactionalId": "cm7p2p1up002pun4jcolmbo9i",
      "email": userEmail,
      "dataVariables": {
        "name": "Reset password",
        "resetPasswordLink": `${process.env.NEXT_PUBLIC_FRONTEND_URL}/reset-password?token=${resetToken}`,
      }
    }, {
      headers: {
        Authorization: `Bearer ${process.env.LOOPS_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
    );
  } catch (error: any) {
    console.error('Error sending email:', error.response?.data || error.message);
    throw new Error("There are some error while sending an email. please try again after some time");
  }
}
