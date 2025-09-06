import { Contract, GlobalState } from "@algorandfoundation/algorand-typescript";

export class MoodTracker extends Contract {
  // Global state to store the mood (default: "neutral")
  mood = GlobalState<string>({ key: "mood", initialValue: "neutral" });

  // Function to update the mood
  setMood(newMood: string): string {
    // Only allow valid moods
    if (newMood === "happy" || newMood === "sad" || newMood === "neutral") {
      this.mood.value = newMood;
    } else {
      throw new Error("Invalid mood! Must be 'happy', 'sad', or 'neutral'.");
    }
    return this.mood.value;
  }

  // Function to get the current mood
  getMood(): string {
    return this.mood.value;
  }
}
