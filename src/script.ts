// Michael Arias - Lab 12
type Theme = "light" | "dark";

function getStoredTheme(): Theme {
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

function applyStoredTheme() {
  if (getStoredTheme() === "dark") {
    document.body.classList.add("dark");
  }
}

applyStoredTheme();

const studentName = "Michael";
let labsCompleted: number = 6;
let isEnrolled: boolean = false;

labsCompleted = labsCompleted + 1;
console.log(`${studentName} has completed ${labsCompleted} labs.`);

const goals: string[] = [
  "Get comfortable with how to write HTML",
  "Get comfortable with layout and styling to make a page look good",
  "Understand Git and GitHub"
];
const goalsList = document.querySelector("#goals-list") as HTMLElement;

goals.forEach(function(goal: string) {
  const item = document.createElement("li");
  item.textContent = goal;
  goalsList.appendChild(item);
});

const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");
const likeMessage = document.querySelector("#like-message") as HTMLElement;

const LikeCounter = {
  // load the saved count
  likes: Number(localStorage.getItem("likes")) || 0,

  increment(): void {
    this.likes = this.likes + 1;
    localStorage.setItem("likes", this.likes.toString()); // save the count
    this.render();
  },

  render(): void {
    if (likeCount) {
      likeCount.textContent = `${this.likes} likes`;
    }

    if (this.likes >= 10) {
      likeMessage.textContent = "Wow, thanks for all the likes!";
    } else if (this.likes >= 5) {
      likeMessage.textContent = "Glad you like it!";
    } else {
      likeMessage.textContent = "";
    }
  }
};

LikeCounter.render();

if (likeBtn && likeCount) {
  likeBtn.addEventListener("click", function() {
    LikeCounter.increment();
  });
} else {
  console.warn("Like button or count element missing from the page");
}

function formatLikes(value: number | string): string {
  if (typeof value === "string") {
    return `${parseInt(value, 10)} likes`;
  }
  return `${value} likes`;
}

console.log(formatLikes(7)); 
console.log(formatLikes("7"));

const themeBtn = document.querySelector("#theme-btn") as HTMLButtonElement;

themeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark");
  const isDark: boolean = document.body.classList.contains("dark");
  const theme: Theme = isDark ? "dark" : "light";
  localStorage.setItem("theme", theme); // save the choice
});

function getGreetingAfterDelay(): Promise<string> {
  return new Promise<string>(function(resolve) {
    setTimeout(function() {
      resolve("Hello from the future!");
    }, 800);
  });
}

async function showGreeting(): Promise<void> {
  const message = await getGreetingAfterDelay();
  console.log(message);
}

showGreeting();

const factBtn = document.querySelector("#fact-btn") as HTMLButtonElement;
const factDisplay = document.querySelector("#fact-display") as HTMLElement;

interface CatFact {
  fact: string;
  length: number;
}

async function loadFact(): Promise<void> {
  factDisplay.textContent = "Loading...";
  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) {
      throw new Error("Server responded with an error");
    }
    const data = (await response.json()) as CatFact;
    factDisplay.textContent = data.fact;
  } catch (error) {
    factDisplay.textContent = "Couldn't load a fact right now. Try again.";
    console.error(error);
  }
}

factBtn.addEventListener("click", loadFact);

interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

const locationBtn = document.querySelector("#location-btn") as HTMLButtonElement;
const locationDisplay = document.querySelector("#location-display") as HTMLElement;

locationBtn.addEventListener("click", function() {
  if (!("geolocation" in navigator)) {
    locationDisplay.textContent = "Geolocation isn't supported.";
    return;
  }

  navigator.geolocation.getCurrentPosition(function(position: GeolocationPosition) {
    const here: UserLocation = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy
    };
    locationDisplay.textContent =
      `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
  }, function(error: GeolocationPositionError) {
    locationDisplay.textContent = "Location access was denied.";
    console.warn(error);
  });
});