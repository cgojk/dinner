import familygattering from "./images/homepage/family-gathering-desktop.jpg";
import familygatteringtablet from "./images/homepage/family-gathering-tablet.jpg";
import familygatteringmobile from "./images/homepage/family-gathering-mobile.jpg";

import specialeventsmobile from "./images/homepage/special-events-mobile.jpg";
import specialeventstablet from "./images/homepage/social-events-tablet.jpg";
import specialevents from "./images/homepage/special-events-desktop.jpg";

import socialmobile from "./images/homepage/social-events-mobile.jpg";
import socialtablet from "./images/homepage/social-events-tablet.jpg";
import socialevents from "./images/homepage/social-events-desktop.jpg";

export default[
     {
    id: "family",
    title: "Family Gathering",
    description:
      "We love for entire families. So please bring everyone along for a special meal with your loved ones. We'll provide a memorable experience for all.",
    desktop: familygattering,
    tablet: familygatteringtablet,
    mobile: familygatteringmobile,
  },
{
    id: "special",
    title: "Special Events",
    description:
      "Whether it's a romantic dinner or special date you're celebrating with others we'll look after you.  We'll be sure to mark your special date with an unforgettable meal.",
    desktop: socialevents,
    tablet: socialtablet,
    mobile: socialmobile,
  },

   {
    id: "social",
    title: "Social Events",
    description:
      "Are you looking to have a larger social event? No problem!! We're more than happy to cater for big  parties.  We'll work with you to make your event a hit with everyone",
    desktop: specialevents,
    tablet: specialeventstablet,
    mobile: specialeventsmobile,
  },

]