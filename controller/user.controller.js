const User = require("../modals/User.modal");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const otpGenerator = require("otp-generator");
const transporter = require("../mailprovider/sendmail");

class usercontroller {
  constructor() {}

  async Signup(req, res) {
    try {
      console.log(req.body);
      console.log(req.file);
      const { fullname, email, password, contact, dateofbirth } = req.body;
      if (!fullname || !email || !password || !contact) {
        return res.status(400).json({ message: "all fields are required" });
      }
      if (password.length < 6) {
        return res
          .status(400)
          .json({ message: "password must contain more than 5 characters" });
      }
      if (!email.includes("@") || !email.includes(".")) {
        return res.status(400).json({ message: "invalid email format" });
      }
      const existinguser = await User.findOne({ email });
      if (existinguser) {
        return res.status(400).json({ message: "user already exists" });
      }

      const hashedpassword = await bcrypt.hash(password, 10);

      const otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
        digits: true,
      });

      const newUser = new User({
        fullname,
        email,
        password: hashedpassword,
        contact,
        dateofbirth,
        image: req.file ? req.file.path : "",
        otp,
        otpExpire: Date.now() + 5 * 60 * 1000,
      });

      await newUser.save();

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "OTP Verification",
        html: `
    <h2>Your OTP is ${otp}</h2>
    <p>It will expire in 5 minutes</p>
  `,
      });

      return res.status(201).json({
        message: "OTP sent to your email. Please verify your account.",
      });
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async VerifyOtp(req, res) {
    try {
      const { email, otp } = req.body;
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      if (user.otp !== otp) {
        return res.status(400).json({ message: "Invalid OTP" });
      }

      if (user.otpExpire < Date.now()) {
        return res.status(400).json({ message: "OTP expired" });
      }

      user.isVerified = true;
      user.otp = null;
      user.otpExpire = null;

      await user.save();
      return res.status(200).json({ message: "Account verified successfully" });
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async Login(req, res) {
    try {
      const { email, password } = req.body;

      const currentuser = await User.findOne({ email });

      if (!currentuser) {
        return res.status(400).json({ message: "Invalid email & password" });
      }

      if (!currentuser.isVerified) {
        return res.status(400).json({
          message: "Verify OTP first",
        });
      }

      const isMatch = await bcrypt.compare(password, currentuser.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid email & password" });
      }

      const payload = {
        _id: currentuser._id,
        fullname: currentuser.fullname,
        email: currentuser.email,
      };

      const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
        expiresIn: Number(process.env.JWT_TOKEN_EXPIRES_IN),
      });

      res.header(process.env.JWT_TOKEN_HEADER, token);

      return res.status(200).json({
        message: "Login successful",
        token,
        user: currentuser,
      });
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async GetById(req, res) {
    try {
      const id = req.params.id;
      const found = await User.findById(id);
      if (!found) {
        return res.status(404).json({ message: "not found" });
      }
      return res.status(200).json(found);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }
  async Update(req, res) {
    try {
      const id = req.params.id;

      const updateData = {...req.body, };

      if (req.file) {
        updateData.image = req.file.path;
      }

      const update = await User.findByIdAndUpdate(id, updateData, {
        new: true,
      });

      if (!update) {
        return res.status(400).json({ message: "cannot update" });
      }

      return res.status(200).json(update);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async Delete(req, res) {
    try {
      const id = req.params.id;
      const deleted = await User.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(400).json({ message: "not found" });
      }
      return res.status(200).json(deleted);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }
}

module.exports = new usercontroller();
