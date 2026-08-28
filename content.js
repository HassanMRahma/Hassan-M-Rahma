/*
  ================================================================
  EDIT THIS FILE TO CHANGE YOUR WEBSITE CONTENT.
  You do NOT need to touch index.html, style.css, or script.js
  to update your text, add pictures, or add a new tab.
  ================================================================

  HOW TABS WORK
  Each object inside "tabs" below becomes one tab on your site.
  Each tab has a list of "entries" - one entry per thing you want
  to show under that tab (a season, a project, a highlight, etc).
  You can have as many entries as you want in a tab.

  HOW TO ADD A PICTURE
  1. Put your image file inside the "images" folder
     (e.g. images/ftc-robot.jpg)
  2. Set "image" below to that path, e.g. "images/ftc-robot.jpg"
  3. Leave "image": "" (empty quotes) if you don't have one yet -
     a placeholder block will show instead.

  HOW TO ADD A WHOLE NEW TAB
  1. Copy one of the { ... } tab blocks below (the outer ones,
     starting with "id:" and ending with the matching "}")
  2. Paste it right before the closing "]" of the tabs list
  3. Change id, label, code, color, and the entries inside it
     - "color" can be "orange" or "green" (or add a new color -
       see the comment near the top of style.css)
  4. Save the file. Refresh your browser. That's it - no other
     file needs to change.
*/

const siteContent = {
  name: "Your Name",
  tagline: "Building robots. Playing midfield. Figuring out the rest.",

  tabs: [
    {
      id: "ftc",
      label: "FTC",
      code: "FT-01",
      color: "orange",
      entries: [
        {
          title: "Team [Number] — [Team Name]",
          role: "Your role (e.g. Build Lead, Programmer, Driver)",
          season: "2024–2025 season",
          description: "Write a few sentences here about what you actually did on the team - a system you built, a problem you solved, or a competition memory worth telling.",
          image: ""
        }
      ]
    },
    {
      id: "frc",
      label: "FRC",
      code: "FR-02",
      color: "orange",
      entries: [
        {
          title: "Team [Number] — [Team Name]",
          role: "Your role on the team",
          season: "2024–2025 season",
          description: "Same idea as above - talk about your specific contribution, favorite build season moment, or what you learned.",
          image: ""
        }
      ]
    },
    {
      id: "soccer",
      label: "JV Soccer",
      code: "JV-09",
      color: "green",
      entries: [
        {
          title: "[Your School] JV Soccer",
          role: "Position (e.g. Midfielder) — #[Jersey Number]",
          season: "2024–2025 season",
          description: "Talk about your position, a favorite game, or what the season was like.",
          image: ""
        }
      ]
    }
  ]
};
