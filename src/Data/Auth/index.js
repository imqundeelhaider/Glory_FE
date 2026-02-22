import { BiLock } from "react-icons/bi";
import { GiCycle } from "react-icons/gi";
import { GoEyeClosed } from "react-icons/go";
import { HiMiniHandThumbUp } from "react-icons/hi2";
import { LiaKeySolid } from "react-icons/lia";
import { MdOutlineMailOutline } from "react-icons/md";
import { TiTick } from "react-icons/ti";

export const register = [
  {
    title: {
      top: "Welcome to",
      bottom: "Innovator.",
      span: "CashFlow",
    },
    description: "Registration Form !",
    inputFields: [
      {
        name: "fname",
        type: "text",
        placeholder: "First Name",
      },
      {
        name: "lname",
        type: "text",
        placeholder: "Last Name",
      },
      {
        name: "email",
        type: "email",
        placeholder: "Enter Email",
      },
      // {
      //   name: "phonenumber",
      //   type: "text",
      //   placeholder: "Phone Number",
      // },
      {
        name: "password",
        type: "password",
        placeholder: "Enter Password",
      },
      {
        name: "confirmPassword",
        type: "password",
        placeholder: "Re-enter Password",
      },
    ],
    submitButton: "Sign up",
    bottomLine: {
      title: "Already have an account?",
      link: {
        name: "Sign in.",
        path: "/login",
      },
    },
  },
];

export const login = [
  {
    title: {
      top: "Welcome to",
      bottom: "Glory",
    },
    inputFields: [
      {
        icon: <MdOutlineMailOutline />,
        type: "email",
        name: "email",
        placeholder: "Email Address",
      },
      {
        icon: <BiLock />,
        type: "password",
        name: "password",
        placeholder: "Password",
        hideIcon: <GoEyeClosed />,
      },
    ],
    forgotLink: { name: "Forget Password ?", path: "/forgotpassword" },
    submitButton: "Sign in",
    bottomLine: {
      title: "Don’t have an account?",
      link: {
        name: "Sign up.",
        path: "/register",
      },
    },
  },
];
export const forgotPassword = [
  {
    title: {
      top: "Forget Password",
    },
    description: "Enter your email address to get the password reset link.",
    inputFields: [
      {
        icon: <MdOutlineMailOutline />,
        type: "email",
        name: "email",
        placeholder: "Email Address",
      },
    ],
    submitButton: "Reset Password",
    bottomLine: {
      title: "Don’t have an account?",
      link: {
        name: "Sign up.",
        path: "/register",
      },
    },
  },
];

export const otp = [
  {
    title: {
      top: "OTP Verification",
    },
    description: "Enter the verification code we just send to your email.",
    inputFields: [
      {
        type: "text",
        name: "number1",
      },
      {
        type: "text",
        name: "number2",
      },
      {
        type: "text",
        name: "number3",
      },
      {
        type: "text",
        name: "number4",
      },
    ],
    submitButton: "Verify",
    bottomLine: {
      title: "OTP send in 27 seconds ! ",
      link: {
        name: "Resend OTP.",
        path: "#",
      },
    },
  },
];

export const resetPassword = [
  {
    title: {
      top: "Reset Password",
    },
    description: "Enter your password twice to reset a new password.",
    inputFields: [
      {
        icon: <BiLock />,
        type: "password",
        name: "password",
        placeholder: "Enter new password",
      },
      {
        icon: <BiLock />,
        type: "password",
        name: "confirmPassword",
        placeholder: "Re-enter new password",
        hideIcon: <GoEyeClosed />,
      },
    ],
    submitButton: "Reset",
  },
];

export const passwordSuccess = [
  {
    title: {
      top: "Password Updated !",
    },
    icon: <HiMiniHandThumbUp />,
    description: "Your password has been updated !",
    submitButton: "Login",
  },
];
export const registerSuccess = [
  {
    title: {
      top: "Account Verified !",
    },
    icon: <HiMiniHandThumbUp />,
    description: "Your account has been verified !",
    submitButton: "Next",
  },
];
export const subscription = [
  {
    title: "Choose Your Plan",
    description: "CashFlow Innovator Subscription Plan is Here...",
    plans: [
      {
        title: "Start-Up",
        icon: <GiCycle/>,
        price: "Free",
        description: "ENJOY ALL THESE FEATURES !",
        features: [
          {
            icon: <TiTick />,
            name: "Unlimited Downloads",
          },
          {
            icon: <TiTick />,
            name: "Email Support",
          },
          {
            icon: <TiTick />,
            name: "Limited Access",
          },
        ],
        button : {
          name : "Choose Plan",
          path : "/paymentDetails"
        }
      },
      {
        title: "PRO",
        icon: <GiCycle/>,
        price: "49$",
        description: "EVERYTHING IN FREE, PLUS !",
        features: [
          {
            icon: <TiTick />,
            name: "Upto 10 Users",
          },
          {
            icon: <TiTick />,
            name: "Email Support, Call Support",
          },
          {
            icon: <TiTick />,
            name: "1 Year Access",
          },
        ],
        button : {
          name : "Choose Plan",
          path : "/paymentDetails"
        }
      },
      {
        title: "Enterprise",
        icon: <GiCycle/>,
        price: "110$",
        description: "EVERYTHING IN PRO PLUS !",
        features: [
          {
            icon: <TiTick />,
            name: "Unlimited Access",
          },
          {
            icon: <TiTick />,
            name: "On Demand Request",
          },
          {
            icon: <TiTick />,
            name: "1 Year Access",
          },
        ],
        button : {
          name : "Choose Plan",
          path : "/paymentDetails"
        }
      },
    ],
  },
];
