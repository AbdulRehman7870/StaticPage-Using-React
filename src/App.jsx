import React from "react";
import Section1 from "./components/Section1/Section";
import Section2 from "./components/section 2/Section2";
import { Tag } from "lucide-react";

const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1539343915366-4da26f7a1f2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE2fHx3b3JraW5nfGVufDB8fDB8fHww",
      intro: "",
      Tag: "Satisfied",
      color:'royalblue',
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: "",
      Tag: "UnderServed",
      color:'lightseagreen',
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: "",
      Tag: "UnderBanked",
      color:'orange',
    },
    {
      img: "https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIwfHx3b3JraW5nfGVufDB8fDB8fHww",
      intro: "",
      Tag: "Underworked",
      color:'fuchsia',
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1675713554219-222b21eb19f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzE3fHx3b3JraW5nfGVufDB8fDB8fHww",
      intro: "",
      Tag: "Hasty",
      color:'crimson',
    },
  ];

  return (
    <div>
      <Section1 users={users} />
      {/* <Section2 /> */}
    </div>
  );
};

export default App;
