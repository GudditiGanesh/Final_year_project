import { Venus, Mars, HeartHandshake } from "lucide-react";

// The three separate prediction flows in the dashboard.
export const TYPE_KEYS = ["female", "male", "both"];

export const ASSESSMENT_TYPES = {
  female: {
    key: "female",
    label: "Female",
    title: "Female Prediction",
    description:
      "Predict fertility from the female partner's hormones, ovarian reserve and history.",
    icon: Venus,
    imageTypes: ["ultrasound", "embryo"],
    tone: "coral",
  },
  male: {
    key: "male",
    label: "Male",
    title: "Male Prediction",
    description:
      "Predict fertility from the male partner's semen parameters and lifestyle factors.",
    icon: Mars,
    imageTypes: ["semen"],
    tone: "deep",
  },
  both: {
    key: "both",
    label: "Both",
    title: "Couple Prediction",
    description:
      "Combine both partners' data for a couple-level prediction, with a per-partner breakdown.",
    icon: HeartHandshake,
    imageTypes: ["ultrasound", "embryo", "semen"],
    tone: "ink",
  },
};

export const normalizeType = (value) => (TYPE_KEYS.includes(value) ? value : "both");
