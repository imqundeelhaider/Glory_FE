import React, { useState, useEffect } from "react";
import { Container, Button, Form, Card, Alert } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { API_URL, NG_URL } from "../../config";
import "./style.css";
import axios from "axios";
import { toast } from "react-toastify";

const Socials = () => {
  const [isaccessToken, setisAccessToken] = useState(false);
  const [userData, setUserData] = useState(null);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [pageDetails, setPageDetails] = useState({
    page_id: "",
    name: "",
    page_access_token: "",
  });
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");
  const [userId, setUserId] = useState(null);

  const [facebookVerified, setFacebookVerified] = useState(false);
  const [instagramVerified, setInstagramVerified] = useState(false);
  const [twitterVerified, setTwitterVerified] = useState(false);
  const [linkedinVerified, setLinkedinVerified] = useState(false);

  const steps = [
    { id: 1, title: "Facebook", icon: <FaFacebook /> },
    { id: 2, title: "Instagram", icon: <FaInstagram /> },
    { id: 3, title: "Twitter", icon: <FaTwitter /> },
    { id: 4, title: "LinkedIn", icon: <FaLinkedin /> },
  ];
  const getFBToken = async (code, user_id) => {
    try {
      const res = await axios.post(`${NG_URL}/custom/facebook/token/`, {
        code,
        user_id,
      });
      console.log("res", res);
      if (res.status === 200) {
        toast.success(res.data.message);
        localStorage.setItem("Facebook", true);
        setFacebookVerified(true); 
      }
    } catch (error) {
      console.error(
        "Error fetching token:",
        error.response?.data || error.message
      );
    }
  };
  const getIGToken = async (code, user_id) => {
    try {
      const res = await axios.post(`${NG_URL}/custom/instagram/`, {
        code,
        user_id,
      });
      console.log("res", res);
      if (res.status === 200) {
        toast.success(res.data.message);
        localStorage.setItem("Instagram", true);
        setFacebookVerified(true); 
      }
    } catch (error) {
      console.error(
        "Error fetching token:",
        error.response?.data || error.message
      );
    }
  };
  const fetchDetails = async (userId) => {
    try {
      const response = await axios.get(
        `${API_URL}/custom/get-user/?user_id=${userId}`,
        {
          responseType: "json",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.facebook_auth.is_verified === true) {
        const fbAuth = response.data.user_data.facebook_auth;
        console.log(fbAuth);
        setisAccessToken(true)

        localStorage.setItem("Facebook", true);
      }
    } catch (error) {
      console.error(
        "Error fetching token from database:",
        error.response?.data || error.message
      );
    }
  };
  useEffect(() => {
    const initialize = async () => {
      const storedUserId = localStorage.getItem("user_id");
      setUserId(storedUserId);
  
      // Wait for fetchDetails to finish before proceeding
      // await fetchDetails(storedUserId);
  
      const fbVerified = JSON.parse(localStorage.getItem("Facebook")) || false;
      const igVerified = JSON.parse(localStorage.getItem("Instagram")) || false;
      const twVerified = JSON.parse(localStorage.getItem("Twitter")) || false;
      const liVerified = JSON.parse(localStorage.getItem("LinkedIn")) || false;
  
      setFacebookVerified(fbVerified);
      setInstagramVerified(igVerified);
      setTwitterVerified(twVerified);
      setLinkedinVerified(liVerified);
  
      if (!fbVerified) {
        setSelectedPlatform("Facebook");
        const queryParams = new URLSearchParams(window.location.search);
        const code = queryParams.get("code");
        console.log("code", code);
        getFBToken(code, storedUserId);
      } else if (!igVerified) {
        setSelectedPlatform("Instagram");
        const queryParams = new URLSearchParams(window.location.search);
        const code = queryParams.get("code");
        console.log("code", code);
        // getIGToken(code);
      } else if (!twVerified) {
        setSelectedPlatform("Twitter");
      } else if (!liVerified) {
        setSelectedPlatform("LinkedIn");
      }
    };
  
    initialize(); // Call the async function
  }, []);
  

  const handleSelectPlatform = (platform) => {
    setSelectedPlatform(platform);
    setPageDetails({ page_id: "", name: "", page_access_token: "" });
    setMessage(null);
  };

  const handleVerify = async () => {
    if (selectedPlatform === "Facebook") {
      const appId = "4127413750862370";
      const redirectUri = "https://glory-admin-panel.vercel.app/socials";
      const scope = [
        "email",
        "pages_manage_cta",
        "pages_manage_instant_articles",
        "pages_show_list",
        "read_page_mailboxes",
        "ads_management",
        "ads_read",
        "business_management",
        "pages_messaging",
        "pages_messaging_phone_number",
        "pages_messaging_subscriptions",
        "attribution_read",
        "page_events",
        "pages_read_engagement",
        "pages_manage_metadata",
        "pages_read_user_content",
        "pages_manage_ads",
        "pages_manage_posts",
        "pages_manage_engagement",
        "instagram_manage_events",
        "manage_app_solution",
      ].join(",");

      const facebookLoginUrl = `https://www.facebook.com/v12.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=${scope}`;
      window.location.href = facebookLoginUrl;
      return;
    }
    if (selectedPlatform === "Instagram") {
      const appId = "9590535587710879";//testing7
      const redirectUri = "https://glory-admin-panel.vercel.app/socials";
      const scope = [
        "email",
        "public_profile",
        "instagram_basic",
        "instagram_content_publish",
        "instagram_manage_comments",
        "instagram_manage_messages",
        "pages_manage_cta",
        "pages_manage_instant_articles",
        "pages_show_list",
        "read_page_mailboxes",
        "ads_management",
        "ads_read",
        "business_management",
        "pages_messaging",
        "pages_messaging_phone_number",
        "pages_messaging_subscriptions",
        "attribution_read",
        "page_events",
        "pages_read_engagement",
        "pages_manage_metadata",
        "pages_read_user_content",
        "pages_manage_ads",
        "pages_manage_posts",
        "pages_manage_engagement",
        "instagram_manage_events",
        "manage_app_solution",
      ].join(",");

      const facebookLoginUrl = `https://www.facebook.com/v12.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=${scope}`;
      window.location.href = facebookLoginUrl;
      return;
    }
    // For other platforms
    const payload = {
      user_id: userId,
      ...pageDetails,
    };

    let platformApiEndpoint = "";
    let successStateSetter = null;
    let storageKey = "";

    switch (selectedPlatform) {
      // case "Instagram":
      //   platformApiEndpoint = `${API_URL}/custom/instagram/`;
      //   successStateSetter = setInstagramVerified;
      //   storageKey = "Instagram";
      //   break;
      case "Twitter":
        platformApiEndpoint = `${API_URL}/custom/twitter/`;
        successStateSetter = setTwitterVerified;
        storageKey = "Twitter";
        break;
      case "LinkedIn":
        platformApiEndpoint = `${API_URL}/custom/linkedin/`;
        successStateSetter = setLinkedinVerified;
        storageKey = "LinkedIn";
        break;
      default:
        return;
    }

    try {
      const response = await fetch(platformApiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage(`${selectedPlatform} Page Verified Successfully!`);
        setMessageType("success");
        successStateSetter(true);
        localStorage.setItem(storageKey, JSON.stringify(true));
      } else {
        setMessage(result.error || "Verification Failed");
        setMessageType("danger");
      }
    } catch (error) {
      setMessage("Network Error: Unable to verify page");
      setMessageType("danger");
    }
  };

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case "Facebook":
        return <FaFacebook className='me-2' />;
      case "Instagram":
        return <FaInstagram className='me-2' />;
      case "Twitter":
        return <FaTwitter className='me-2' />;
      case "LinkedIn":
        return <FaLinkedin className='me-2' />;
      default:
        return null;
    }
  };
  // const handleDisconnect = async () => {
  //   try {
  //     localStorage.removeItem("Facebook");
  
  //     await axios.delete(
  //       "https://ceaa-39-63-253-99.ngrok-free.app/custom/facebook/delete",
  //       {
  //         data: { user_id: userId },          // ← body goes here
  //         headers: { "Content-Type": "application/json" }
  //       }
  //     );
  // setFacebookVerified(false);
  //     toast.success("Facebook disconnected");
  //   } catch (err) {
  //     console.error(err);
  //     toast.error("Unable to disconnect Facebook");
  //   }
  // };
  // const handleInstagramDisconnect = async () => {
  //   try {
  //     localStorage.removeItem("Instagram");
  
  //     await axios.delete(`${NG_URL}/custom/instagram/delete`, {
  //       data: { user_id: userId },
  //       headers: { "Content-Type": "application/json" },
  //     });
  
  //     setInstagramVerified(false);
  //     toast.success("Instagram disconnected");
  //   } catch (err) {
  //     console.error(err);
  //     toast.error("Unable to disconnect Instagram");
  //   }
  // };
  const handleDisconnect = async (platform) => {
    const apiEndpoints = {
      Facebook: `${NG_URL}/custom/facebook/delete`,
      Instagram: `${NG_URL}/custom/instagram/delete`,
      // Add other platforms here
    };
  
    try {
      localStorage.removeItem(platform);
      await axios.delete(apiEndpoints[platform], {
        data: { user_id: userId },
        headers: { "Content-Type": "application/json" },
      });
  
      switch (platform) {
        case "Facebook":
          setFacebookVerified(false);
          break;
        case "Instagram":
          setInstagramVerified(false);
          break;
      
      }
  
      toast.success(`${platform} disconnected`);
    } catch (err) {
      console.error(err);
      toast.error(`Unable to disconnect ${platform}`);
    }
  };
  
  return (
    <Container>
      <h1>Social Profiles</h1>

      {/* Stepper Component */}
      <div className='stepper-container mt-3'>
        <ol className='stepper-list'>
          {steps.map((s, index) => (
            <li
              key={s.id}
              className={`stepper-item ${
                selectedPlatform === s.title ? "active" : ""
              } ${facebookVerified && s.title === "Facebook" ? "completed" : ""}
                 ${
                   instagramVerified && s.title === "Instagram"
                     ? "completed"
                     : ""
                 }
                 ${twitterVerified && s.title === "Twitter" ? "completed" : ""}
                 ${
                   linkedinVerified && s.title === "LinkedIn" ? "completed" : ""
                 }
              `}
              onClick={() => handleSelectPlatform(s.title)}
            >
              <div className='step-circle'>
                <span>{s.id}</span>
              </div>
              <p className='step-label'>
                {s.icon} {s.title}
              </p>
              {index !== steps.length - 1 && <div className='step-line' />}
            </li>
          ))}
        </ol>
      </div>

      {selectedPlatform && (
        <Card className='page-details mt-3'>
          <Card.Body className='d-flex flex-column align-items-center'>
            {(selectedPlatform === "Facebook" && facebookVerified) ||
            (selectedPlatform === "Instagram" && instagramVerified) ||
            (selectedPlatform === "Twitter" && twitterVerified) ||
            (selectedPlatform === "LinkedIn" && linkedinVerified) ? (
              <Alert variant='success' className='w-100 text-center'>
                <div className='d-flex align-items-center justify-content-center'>
                  <MdOutlineVerifiedUser className='me-2' />
                  <span>{selectedPlatform} Page Verified Successfully!</span>
                  
                </div>
                <Button onClick={handleDisconnect}>Disconnect {selectedPlatform}</Button>
              </Alert>
            ) : (
              <>
                {message && (
                  <Alert variant={messageType} className='w-100 text-center'>
                    {message}
                  </Alert>
                )}
                <Button variant='dark' onClick={handleVerify}>
                  {getPlatformIcon(selectedPlatform)}
                  Connect with {selectedPlatform}
                </Button>
              </>
            )}
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Socials;
