import React, { useState, useEffect } from "react";
import { Container, Button, Form, Card, Alert } from "react-bootstrap";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaSmile,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { API_URL } from "../../../config";
import EmojiPicker from "emoji-picker-react";
const CreatePost = () => {
  const [pageDetails, setPageDetails] = useState({ message: "" });
  const [mediaFiles, setMediaFiles] = useState([]);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");
  const [userId, setUserId] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [platforms, setPlatforms] = useState({
    Facebook: false,
    Instagram: false,
    Twitter: false,
    LinkedIn: false,
  });

  const handleEmojiClick = (emojiData) => {
    setPageDetails((prev) => ({
      ...prev,
      message: prev.message + emojiData.emoji,
    }));
  };
  useEffect(() => {
    const storedUserId = localStorage.getItem("user_id");
    setUserId(storedUserId);

    // Get verification status from localStorage
    setPlatforms({
      Facebook: JSON.parse(localStorage.getItem("Facebook")) || false,
      Instagram: JSON.parse(localStorage.getItem("Instagram")) || false,
      Twitter: JSON.parse(localStorage.getItem("Twitter")) || false,
      LinkedIn: JSON.parse(localStorage.getItem("LinkedIn")) || false,
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPageDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
  };

  const handleClear = () => {
    setPageDetails({ message: "" });
    setMediaFiles([]);
  };

  const handleVerify = async () => {
    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("message", pageDetails.message);
    mediaFiles.forEach((file) => formData.append("media", file)); // Backend must support `media[]`

    try {
      const response = await fetch(`${API_URL}/custom/facebook/post/`, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      handleClear();
      if (response.ok) {
        setMessage("Post created Successfully!");
        setMessageType("success");
      } else {
        setMessage(result.error || "Post creation Failed");
        setMessageType("danger");
      }
    } catch (error) {
      setMessage("Network Error: Unable to create post");
      setMessageType("danger");
    }
  };

  return (
    <Container>
      <h1>Create Post</h1>
      <Card className='page-details mt-3'>
        <Card.Body>
          <Card.Title>Create Post</Card.Title>
          {message && <Alert variant={messageType}>{message}</Alert>}
          <Form className='d-flex flex-column gap-3 mt-2'>
            <div className='position-relative'>
              <Form.Control
                as='textarea'
                rows={5}
                name='message'
                value={pageDetails.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                style={{
                  paddingBottom: mediaFiles.length > 0 ? "180px" : "inherit",
                }}
              />

              {mediaFiles.length > 0 && (
                <div
                  className='d-flex gap-2 flex-wrap position-absolute'
                  style={{
                    bottom: "10px",
                    left: "10px",
                    zIndex: 2,
                    maxHeight: "160px",
                    overflowX: "auto",
                  }}
                >
                  {mediaFiles.map((file, index) => (
                    <div
                      key={index}
                      style={{
                        position: "relative",
                        width: "100px",
                        height: "120px",
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: "1px solid #ccc",
                        backgroundColor: "#f9f9f9",
                      }}
                    >
                      <span
                        onClick={() =>
                          setMediaFiles((prev) =>
                            prev.filter((_, i) => i !== index)
                          )
                        }
                        style={{
                          position: "absolute",
                          top: "3px",
                          right: "5px",
                          cursor: "pointer",
                          color: "red",
                          fontWeight: "bold",
                          backgroundColor: "#fff",
                          borderRadius: "50%",
                          padding: "2px 5px",
                          fontSize: "12px",
                          zIndex: 3,
                        }}
                      >
                        ❌
                      </span>
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt='preview'
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <video
                          src={URL.createObjectURL(file)}
                          controls
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add to your post section */}
            <div className='add-to-post-section border-top pt-3'>
              <p className='fw-bold mb-2'>Add to your post</p>
              <div className='d-flex flex-wrap gap-3 align-items-center'>
                {/* Media Upload */}
                <input
                  type='file'
                  accept='image/*,video/*'
                  multiple
                  hidden
                  id='mediaUpload'
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    setMediaFiles((prev) => [...prev, ...files]);
                  }}
                />
                <Button
                  variant='dark'
                  className='d-flex align-items-center gap-1'
                  onClick={() => document.getElementById("mediaUpload").click()}
                >
                  📷 Photo/Video
                </Button>

                {/* Emoji Button */}
                <Button
                  variant='dark'
                  className='d-flex align-items-center gap-2'
                  onClick={() => setShowEmojiPicker((prev) => !prev)}
                >
                  <FaSmile /> Emoji
                </Button>
              </div>
              {showEmojiPicker && (
                <div className='mt-2'>
                  <EmojiPicker onEmojiClick={handleEmojiClick} />
                </div>
              )}

              {/* Platform Checkboxes */}
              <div className='mt-3 d-flex gap-3 flex-wrap'>
                {Object.entries(platforms).map(([platform, verified]) => (
                  <Form.Check
                    key={platform}
                    type='checkbox'
                    label={
                      <>
                        {platform === "Facebook" && <FaFacebook />}{" "}
                        {platform === "Instagram" && <FaInstagram />}{" "}
                        {platform === "Twitter" && <FaTwitter />}{" "}
                        {platform === "LinkedIn" && <FaLinkedin />} {platform}
                      </>
                    }
                    disabled={!verified}
                  />
                ))}
              </div>
            </div>

            <div className='text-end'>
              <Button variant='success' onClick={handleVerify}>
                Post
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CreatePost;

// import React, { useState, useEffect } from "react";
// import { Container, Button, Form, Card, Alert } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";
// import {
//   FaFacebook,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedin,
//   FaSmile,
//   FaPhotoVideo,
// } from "react-icons/fa";
// import EmojiPicker from "emoji-picker-react";
// import "./SlowFlipDeals.css";
// import { API_URL } from "../../../config";

// const CreatePost = () => {
//   const [pageDetails, setPageDetails] = useState({
//     message: "",
//     media: null,
//     platforms: {
//       facebook: false,
//       instagram: false,
//       twitter: false,
//       linkedin: false,
//     },
//   });
//   const [message, setMessage] = useState(null);
//   const [messageType, setMessageType] = useState("success");
//   const [userId, setUserId] = useState(null);
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);
//   const [platformVerification, setPlatformVerification] = useState({
//     facebook: false,
//     instagram: false,
//     twitter: false,
//     linkedin: false,
//   });

//   useEffect(() => {
//     const storedUserId = localStorage.getItem("user_id");
//     setUserId(storedUserId);

//     const fbVerified = JSON.parse(localStorage.getItem("Facebook")) || false;
//     const igVerified = JSON.parse(localStorage.getItem("Instagram")) || false;
//     const twitterVerified =
//       JSON.parse(localStorage.getItem("Twitter")) || false;
//     const linkedinVerified =
//       JSON.parse(localStorage.getItem("LinkedIn")) || false;

//     setPlatformVerification({
//       facebook: fbVerified,
//       instagram: igVerified,
//       twitter: twitterVerified,
//       linkedin: linkedinVerified,
//     });
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setPageDetails((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMediaUpload = (e) => {
//     setPageDetails((prev) => ({ ...prev, media: e.target.files[0] }));
//   };

//   const handleEmojiClick = (emojiData) => {
//     setPageDetails((prev) => ({
//       ...prev,
//       message: prev.message + emojiData.emoji,
//     }));
//   };

//   const handlePlatformChange = (platform) => {
//     if (!platformVerification[platform]) return;
//     setPageDetails((prev) => ({
//       ...prev,
//       platforms: {
//         ...prev.platforms,
//         [platform]: !prev.platforms[platform],
//       },
//     }));
//   };

//   const handleClear = () => {
//     setPageDetails({
//       message: "",
//       media: null,
//       platforms: {
//         facebook: false,
//         instagram: false,
//         twitter: false,
//         linkedin: false,
//       },
//     });
//   };

//   const handleVerify = async () => {
//     const formData = new FormData();
//     formData.append("user_id", userId);
//     formData.append("message", pageDetails.message);
//     if (pageDetails.media) {
//       formData.append("media", pageDetails.media);
//     }

//     const selectedPlatforms = Object.keys(pageDetails.platforms).filter(
//       (platform) => pageDetails.platforms[platform]
//     );
//     formData.append("platforms", JSON.stringify(selectedPlatforms));

//     try {
//       const response = await fetch(`${API_URL}/custom/facebook/post/`, {
//         method: "POST",
//         body: formData,
//       });

//       const result = await response.json();
//       handleClear();

//       if (response.ok) {
//         setMessage("Post created Successfully!");
//         setMessageType("success");
//       } else {
//         setMessage(result.error || "Post creation Failed");
//         setMessageType("danger");
//       }
//     } catch (error) {
//       setMessage("Network Error: Unable to create post");
//       setMessageType("danger");
//     }
//   };

//   return (
//     <Container>
//       <h1>Create Post</h1>

//       <Card className='page-details mt-3'>
//         <Card.Body>
//           <Card.Title>Create Post</Card.Title>
//           {message && <Alert variant={messageType}>{message}</Alert>}
//           <Form
//             className='d-flex flex-column gap-3 mt-2'
//             encType='multipart/form-data'
//           >
//             <Form.Group>
//               <div className='position-relative'>
//                 <Form.Control
//                   as='textarea'
//                   rows={5}
//                   name='message'
//                   value={pageDetails.message}
//                   onChange={handleChange}
//                   placeholder="What's on your mind?"
//                   className='pe-5'
//                   style={{
//                     paddingBottom: pageDetails.media ? "160px" : "inherit",
//                   }}
//                 />

//                 {pageDetails.media && (
//                   <div
//                     className='media-preview mt-2 position-absolute'
//                     style={{
//                       bottom: "10px",
//                       left: "10px",
//                       width: "120px",
//                       height: "140px",
//                       borderRadius: "8px",
//                       overflow: "hidden",
//                       zIndex: 2,
//                       border: "1px solid #ccc",
//                       backgroundColor: "#f9f9f9",
//                     }}
//                   >
//                     {pageDetails.media.type.startsWith("image/") ? (
//                       <img
//                         src={URL.createObjectURL(pageDetails.media)}
//                         alt='preview'
//                         style={{
//                           width: "100%",
//                           height: "100%",
//                           objectFit: "cover",
//                         }}
//                       />
//                     ) : pageDetails.media.type.startsWith("video/") ? (
//                       <video
//                         src={URL.createObjectURL(pageDetails.media)}
//                         controls
//                         style={{
//                           width: "100%",
//                           height: "100%",
//                           objectFit: "cover",
//                         }}
//                       />
//                     ) : null}
//                   </div>
//                 )}
//               </div>
//             </Form.Group>

//             {/* Add to your post section */}
//             <div className='add-to-post-section border-top pt-3'>
//               <p className='fw-bold mb-2'>Add to your post</p>
//               <div className='d-flex flex-wrap gap-3'>
//                 {/* Photo/Video Button */}
//                 <Form.Group>
//                   <Form.Label className='btn btn-dark d-flex align-items-center gap-2 mb-0'>
//                     <FaPhotoVideo /> Photo/Video
//                     <Form.Control
//                       type='file'
//                       accept='image/*,video/*'
//                       onChange={handleMediaUpload}
//                       hidden
//                     />
//                   </Form.Label>
//                 </Form.Group>

//                 {/* Emoji Button */}
//                 <Button
//                   variant='dark'
//                   className='d-flex align-items-center gap-2'
//                   onClick={() => setShowEmojiPicker((prev) => !prev)}
//                 >
//                   <FaSmile /> Emoji
//                 </Button>
//               </div>

//               {/* Show emoji picker */}
//               {showEmojiPicker && (
//                 <div className='mt-2'>
//                   <EmojiPicker onEmojiClick={handleEmojiClick} />
//                 </div>
//               )}

//               {/* Show selected file name (optional) */}
//               {pageDetails.media && (
//                 <div className='mt-2 text-muted'>
//                   Selected: {pageDetails.media.name}
//                 </div>
//               )}
//             </div>

//             {/* Platform checkboxes */}
//             <div className='pt-3 border-top'>
//               <p className='fw-bold mb-2'>Choose Platforms</p>
//               <div className='d-flex flex-wrap gap-3'>
//                 <Form.Check
//                   type='checkbox'
//                   label={
//                     <>
//                       <FaFacebook className='me-1' /> Facebook
//                     </>
//                   }
//                   checked={pageDetails.platforms.facebook}
//                   disabled={!platformVerification.facebook}
//                   onChange={() => handlePlatformChange("facebook")}
//                 />
//                 <Form.Check
//                   type='checkbox'
//                   label={
//                     <>
//                       <FaInstagram className='me-1' /> Instagram
//                     </>
//                   }
//                   checked={pageDetails.platforms.instagram}
//                   disabled={!platformVerification.instagram}
//                   onChange={() => handlePlatformChange("instagram")}
//                 />
//                 <Form.Check
//                   type='checkbox'
//                   label={
//                     <>
//                       <FaTwitter className='me-1' /> Twitter
//                     </>
//                   }
//                   checked={pageDetails.platforms.twitter}
//                   disabled={!platformVerification.twitter}
//                   onChange={() => handlePlatformChange("twitter")}
//                 />
//                 <Form.Check
//                   type='checkbox'
//                   label={
//                     <>
//                       <FaLinkedin className='me-1' /> LinkedIn
//                     </>
//                   }
//                   checked={pageDetails.platforms.linkedin}
//                   disabled={!platformVerification.linkedin}
//                   onChange={() => handlePlatformChange("linkedin")}
//                 />
//               </div>
//             </div>

//             <div className='text-end'>
//               <Button variant='success' onClick={handleVerify}>
//                 Post
//               </Button>
//             </div>
//           </Form>
//         </Card.Body>
//       </Card>
//     </Container>
//   );
// };

// export default CreatePost;
