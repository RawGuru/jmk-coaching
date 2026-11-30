// In-person availability. Truthful, editable by the owner.
// status: "open"  = accepting requests (not a scheduled trip)
//         "confirmed" = a paid engagement is set; add real dates in `when`.
// Never mark a city "confirmed" until scope, dates, travel, and payment are agreed.

export const availabilityNote =
  "I work with people in Pittsburgh and travel for private engagements by arrangement. The cities below are open for requests. We confirm dates once we have agreed on the work, travel, and fee.";

export const windows = [
  { city: "Pittsburgh", status: "open", when: "Home base", note: "Available most weeks." },
  { city: "Los Angeles", status: "open", when: "By arrangement", note: "Accepting requests." },
  { city: "New York", status: "open", when: "By arrangement", note: "Accepting requests." },
  { city: "Barcelona", status: "open", when: "By arrangement", note: "Accepting requests." },
  { city: "Rome", status: "open", when: "By arrangement", note: "Accepting requests." },
  { city: "Mexico City", status: "open", when: "By arrangement", note: "Accepting requests." },
];
