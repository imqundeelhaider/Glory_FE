import { AiOutlineHome } from "react-icons/ai";
import { GoDotFill } from "react-icons/go";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa";


export const slowflipdeals = [
  {
    title: "Create A New Slow Flip Deal",
    icon: <AiOutlineHome />,
    subtitle: "Dashboard",
    doticon: <GoDotFill />,
    deal: "Create Slow Flip Deal",
    Information: [
      {
        icon: <IoDocumentTextOutline />,
        title: "Slow Flip Information",
      },
      {
        icon: <FaUser />,
        title: "Additional Information",
      },
    ],
  }, 
];

export const flipinformation = [
  {
    inputFields: [
      {
        name: "title",
        type: "text",
        placeholder: "Enter Slow Flip Title",
        label: "Title",
        size: "12",
      },
      {
        name: "address",
        type: "text",
        placeholder: "Enter a Location",
        label: "Slow Flip Property Address",
        size: "12",
      },
      {
        name: "bedrooms",
        type: "text",
        placeholder: "Enter Total Bedrooms",
        label: "Bedrooms",
        size: "4",
      },
      {
        name: "baths",
        type: "text",
        placeholder: "Enter Total Baths",
        label: "Total Baths",
        size: "4",
      },
      {
        name: "area",
        type: "text",
        placeholder: "Enter Area in Square Feet",
        label: "Area in Square Feet",
        size: "4",
      },
      {
        name: "price",
        type: "text",
        placeholder: "Enter the Price",
        label: "Price (Customer Price)",
        size: "4",
      },
      {
        name: "occupantPrice",
        type: "text",
        placeholder: "Enter Price",
        label: "Occupant Price",
        size: "4",
      },
      {
        name: "monthlyPaymentMin",
        type: "text",
        placeholder: "Enter Monthly Cash",
        label: "Monthly Payment (Minimum)",
        size: "4",
      },
      {
        name: "monthlyPaymentMax",
        type: "text",
        placeholder: "Enter Monthly Payment",
        label: "Monthly Payment (Maximum) ",
        size: "4",
      },
      {
        name: "propertyType",
        type: "select",
        placeholder: "Select Property Type",
        label: "Property Type",
        size: "4",
        options: [
          {
            value: "House",
            name: "House",
          },
          {
            value: "Shop",
            name: "Shop",
          },
        ],
      },
      {
        name: "annualReturnMin",
        type: "text",
        placeholder: "You know, I’m just a placeholder",
        label: "Approx. Annual Minimum Return (%)",
        size: "4",
      },
      {
        name: "annualReturnMax",
        type: "text",
        placeholder: "You know, I’m just a placeholder",
        label: "Approx. Annual Maximum Return (%)",
        size: "4",
      },
      {
        name: "closingDate",
        type: "date",
        placeholder: "MM/DD/YYYY",
        label: "Closing Date",
        size: "4",
      },
      {
        name: "image",
        type: "file",
        placeholder: "Choose File",
        label: "(Front Exterior of Property Recommended)",
        size: "4",
      },
      {
        name: "images",
        type: "dropzone",
        placeholder: "Drag and Drop some files here , or click to select files ",
        size: "12",
      },
    ],
  }
];

export const additionalinformation = [
{
    inputFields: [
      {
        name: "customer",
        type: "select",
        placeholder: "Select",
        label: "Send to Specific Customer Type",
        size: "12",
        options: [
          {
            value: "Paid Customer",
            name: "Paid Customer",
          },
          {
            value: "Free Customer",
            name: "Free Customer",
          },
        ],
      },
      {
        name: "existing",
        type: "select",
        placeholder: "Select",
        label: "Send to Specific Existing Customer",
        size: "12",
        options: [
          {
            value: "Paid Customer",
            name: "Paid Customer",
          },
          {
            value: "Free Customer",
            name: "Free Customer",
          },
        ],
      },
      {
        name: "email",
        type: "text",
        placeholder: "Stuart.Jmaes123@gmial.com",
        label: "Add Emails",
        size: "8",
      },
      {
        size: "4",
      },
    ],
  },
];
