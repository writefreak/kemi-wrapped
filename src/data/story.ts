export interface Trait {
  name: string;
  reason: string;
}
export interface Moment {
  id: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
}

export interface Story {
  name: string;
  fullName: string;
  title: string;
  birthday: string;
  song: string | null;
  opening: string;
  hours: { total: number; sentence: string };
  showedUp: { total: number; label: string; sentence: string };
  traits: Trait[];
  moments: Moment[];
  thanks: string[];
  letter: {
    greeting: string;
    paragraphs: string[];
    signOff: string;
    from: string;
  };
  closing?: string;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const story: Story = {
  name: "KEMI",
  fullName: "Oluwakemisola Esther Amuleya",
  title: "Kemi’s Year",
  birthday: "2027-01-23", // REPLACE: her birthday, YYYY-MM-DD
  song: "/myoasis.mp3", // REPLACE: add public/song.mp3, or set to null
  opening:
    "I made this for you, so that you can see your year the way it looked from where I was standing.",
  hours: {
    total: 480, // REPLACE: your estimate
    sentence:
      "Well I'm not sure of the numbers but some of those hours were loud and silly, some were very quiet, but I'm grateful that I got to spend them with you.",
  },
  showedUp: {
    total: 365,
    label: "times YOU showed up for me",
    sentence:
      "Inside this number are the messages, the check-ins and the patient listening, and all the ordinary days when knowing you were there made it easier for me to keep going.",
  },
  // REPLACE: adjust each reason with a real memory
  traits: [
    {
      name: "Steady",
      reason:
        "When a season got hard you did not step back, and you stayed close for as long as it lasted.",
    },
    {
      name: "Patient",
      reason:
        "You let me take my time to find the words, and you never hurried me towards feeling better.",
    },
    {
      name: "Honest",
      reason:
        "You tell me the truth with care, even when agreeing with me would have been much easier.",
    },
    {
      name: "Funny",
      reason:
        "You can find something to laugh about on a heavy day without ever making light of how I feel.",
    },
    {
      name: "Generous",
      reason:
        "You gave your resources, time and attention freely, and you never once made it feel like a debt.",
    },
  ],
  // REPLACE: your photos (for local files use "/photos/name.jpg") and captions
  moments: [
    {
      id: "together",
      image: unsplash("photo-1529156069898-49953e39b3ac"),
      alt: "Friends sitting close together outdoors",
      title: "The day we could not stop laughing",
      caption:
        "I no longer remember what started it, but I remember how light I felt for the rest of the day.",
    },
    {
      id: "coffee",
      image: unsplash("photo-1495474472287-4d71bcdd2085"),
      alt: "Two cups of coffee on a table",
      title: "The long conversation",
      caption:
        "We meant to talk for a little while, and you stayed until I had said everything I needed to say.",
    },
    {
      id: "sunrise",
      image: unsplash("photo-1470252649378-9c29740c9fa2"),
      alt: "Soft morning light over a misty field",
      title: "When things began to lift",
      caption:
        "Mornings slowly became easier, and you were there before, during and after that change.",
    },
  ],
  // REPLACE: real things she did this year
  thanks: [
    "You checked on me when I had gone quiet.",
    "You listened to the same worry more than once, with the same care each time.",
    "You helped me through depression, one ordinary day at a time.",
    "You celebrated my small wins as though they were large ones.",
    "You never made me feel like I was too much.",
  ],
  letter: {
    greeting: "Hey Babe,",
    paragraphs: [
      "Today's your day and I'm using this medium to appreciate God for planting you in my life.",
      "You're one of the best persons in my life. You've shown me real grace and love as a friend.",
      "There were stretches when I wasn't easy to reach and didn't have much to give back. You stayed anyway and never asked me to explain everything before being kind to me, and you didn't treat my worst days as the whole of who I am.",
      "When the depression was heavy, your presence helped more than I knew how to tell you then. You never made me feel like too much. I could be honest with you and still expect to find you there afterwards.",
      "I want you to know that this changed something for me. I understand friendship better because of how you have practised it consistently, gently and without keeping score. I'm a better friend because you've always been a good example.",
      "I also hope you let yourself be looked after in the same way. On the days when you're the one who is tired, you don't have to be steady for me because I'd be glad to sit beside you.",
      "Happy birthday, Oluwakemisola. You're truly rare gem and I'm so thankful that I got to know you.",
    ],
    signOff: "With love and gratitude,",
    from: "Tage",
  },
};
