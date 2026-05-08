const kb = {
  General: {
    "hello": "Hi! I can help with admissions, fees, placements, courses, and events.",
    "contact": "You can reach the admissions office at admissions@university.edu or +1-555-0100.",
  },
  Admissions: {
    "eligibility": "Admissions require completion of prior qualifying education with at least 50% marks (program-specific rules apply).",
    "deadline": "The current admission cycle closes on July 15. Apply early to secure scholarships.",
    "documents": "Common required documents: ID proof, transcripts, passport-size photo, entrance test score, and migration certificate (if applicable)."
  },
  "Fee Structure": {
    "fee": "Undergraduate tuition starts at $3,500/semester; postgraduate starts at $4,500/semester. Hostel and lab charges are separate.",
    "scholarship": "Merit scholarships up to 40% are available based on entrance score and academic record.",
    "payment": "Fees can be paid semester-wise through portal, bank transfer, or on-campus finance office."
  },
  Placements: {
    "placement": "Recent placement rate: 88% overall, with top recruiters in IT, consulting, and core engineering domains.",
    "salary": "Average package last year was $8,200/year equivalent; top package reached $21,000/year equivalent.",
    "internship": "Internships are offered from 3rd year onward through the Career Development Cell."
  },
  Courses: {
    "courses": "We offer B.Tech, BBA, BCA, MBA, MCA, and M.Tech programs across multiple specializations.",
    "duration": "UG programs are typically 3–4 years; PG programs are 2 years.",
    "syllabus": "You can download updated syllabi from the academics section of the university website."
  },
  Events: {
    "event": "Upcoming events include Orientation Week (June 20), Tech Fest (August 12), and Career Fair (September 8).",
    "fest": "The annual cultural fest registrations open in July with inter-college competitions.",
    "seminar": "Guest seminars are announced monthly; check the Events calendar for exact dates."
  }
};

const topics = Object.keys(kb);
let activeTopic = "General";

const topicList = document.getElementById("topic-list");
const messages = document.getElementById("messages");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const activeTopicLabel = document.getElementById("active-topic");

function renderTopics() {
  topicList.innerHTML = "";
  topics.forEach(topic => {
    const btn = document.createElement("button");
    btn.className = `topic-btn ${topic === activeTopic ? "active" : ""}`;
    btn.textContent = topic;
    btn.onclick = () => {
      activeTopic = topic;
      activeTopicLabel.textContent = topic;
      renderTopics();
      bot(`Switched to ${topic}. Ask me anything related to ${topic.toLowerCase()}.`);
    };
    topicList.appendChild(btn);
  });
}

function append(text, cls) {
  const div = document.createElement("div");
  div.className = `msg ${cls}`;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

const bot = text => append(text, "bot");
const user = text => append(text, "user");

function answer(question) {
  const q = question.toLowerCase();
  const bank = kb[activeTopic];
  for (const key of Object.keys(bank)) {
    if (q.includes(key)) return bank[key];
  }

  for (const topic of topics) {
    for (const key of Object.keys(kb[topic])) {
      if (q.includes(key)) return kb[topic][key];
    }
  }

  return "I’m not fully sure about that. Please click 'Talk to an Advisor' and share your details for human follow-up.";
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  user(text);
  input.value = "";
  setTimeout(() => bot(answer(text)), 200);
});

document.getElementById("escalate-btn").addEventListener("click", () => {
  bot("I’ve created an escalation request. A human administrator will contact you within 1 business day. Please email support@university.edu with your phone number and query reference #UA-1024.");
});

renderTopics();
bot("Welcome to UniAssist! Select a topic on the left or ask your question directly.");
