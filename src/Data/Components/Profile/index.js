export const steps = [
  {
    id: 1,
    title: "Business Basics",
    fields: [
      {
        label: "Business Name",
        type: "select",
        options: ["Retail", "Restaurant", "Service", "Healthcare", "Other"],
        placeholder: "Select business type",
        name: "type",
        required: true,
      },
      {
        label: "Category",
        type: "select",
        options: ["Food", "Technology", "Fashion", "Finance", "Education"],
        placeholder: "Select category",
        name: "category",
        required: true,
      },
      {
        label: "Address",
        type: "text",
        placeholder: "Enter address",
        name: "address",
        required: true,
      },
      {
        label: "Phone",
        type: "text",
        placeholder: "Enter phone number",
        name: "phone",
        required: true,
      },
      {
        label: "Email",
        type: "email",
        placeholder: "Enter email",
        name: "email",
        required: true,
      },
      {
        label: "Website",
        type: "text",
        placeholder: "Enter website URL",
        name: "website",
        required: true,
      },
      {
        label: "Working Hours",
        type: "hours", // 👈 custom field
        name: "working_hours",
        // required: true,
      },
    ],
  },
  {
    id: 2,
    title: "Content & Assets",
    fields: [
      {
        label: "Menu Link",
        type: "text",
        placeholder: "Enter menu link",
        name: "menu_link",
        required: true,
      },
      {
        label: "Reservation Link",
        type: "text",
        placeholder: "Enter reservation link",
        name: "reservation_link",
        required: true,
      },
      {
        label: "Online Ordering Link",
        type: "text",
        placeholder: "Enter ordering link",
        name: "online_ordering_link",
        required: true,
      },

      {
        label: "About Us",
        type: "text",
        placeholder: "Enter About us",
        name: "about_us",
        required: true,
      },
      { label: "Menu Upload", type: "file", name: "menu_images", },
    ],
  },
  {
    id: 3,
    title: "Operational Data",
    fields: [
      { label: "First Open Date", type: "date", name: "first_open_date", required: true, },
      {
        label: "Top 1st Competitor",
        type: "text",
        placeholder: "Enter 1st competitor",
        name: "first_competitor",
        required: true,
      },
      {
        label: "Top 2nd Competitor",
        type: "text",
        placeholder: "Enter 2nd competitor",
        name: "sec_competitor",
        
      },
      {
        label: "Top 3rd Competitor",
        type: "text",
        placeholder: "Enter 3rd competitor",
        name: "third_competitor",
      },
    ],
  },
];
