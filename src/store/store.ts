import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
interface Character {
  name: string;
  pronouns: string;
  coffee: string;
  appearance: string;
  manifestation: string;
  lifestyle: string;
  anomaly: string;
  reality: string;
  competency: string;
  qualities: Qualities;
  commendations: number;
  demerits: number;
  tracks: Tracks;
}

export type Tracks = {
  realityTrigger: number;
  anomalyQA1: number;
  anomalyQA2: number;
  anomalyQA3: number;
  wlbAnomaly: number;
  wlbReality: number;
  wlbCompotency: number;
};

export type Qualities = {
  empathy: number;
  duplicity: number;
  dynamism: number;
  attentiveness: number;
  initiative: number;
  subtleness: number; // fixed
  presence: number;
  persistence: number;
  professionalism: number; // fixed
};

type CharacterState = {
  character: Character;
  route: "character" | "tracks";
};

export type QualityKey = keyof Qualities;
export type TrackKey = keyof Tracks;

type CharacterActions = {
  setName: (name: string) => void;
  setPronouns: (name: string) => void;
  setCoffee: (name: string) => void;
  setAppearance: (name: string) => void;
  setManifestation: (name: string) => void;
  increaseQuality: (quality: QualityKey) => void;
  decreaseQuality: (quality: QualityKey) => void;
  increaseTrack: (track: TrackKey) => void;
  decreaseTrack: (track: TrackKey) => void;
  viewCharacter: () => void;
  viewTracks: () => void;
};

type CharacterStore = CharacterState & CharacterActions;

export const useCharacter = create<CharacterStore>()(
  immer((set) => ({
    character: initialCharacter(),
    route: "character",
    setName: (newName) =>
      set((state) => ({ character: { ...state.character, name: newName } })),
    setPronouns: (newPronouns) =>
      set((state) => ({
        character: { ...state.character, pronouns: newPronouns },
      })),
    setCoffee: (newCoffee) =>
      set((state) => ({
        character: { ...state.character, coffee: newCoffee },
      })),
    setAppearance: (newAppearance) =>
      set((state) => ({
        character: { ...state.character, appearance: newAppearance },
      })),
    setManifestation: (newManifestation) =>
      set((state) => ({
        character: { ...state.character, manifestation: newManifestation },
      })),
    increaseQuality: (quality) =>
      set((state) => {
        state.character.qualities[quality] += 1;
      }),
    decreaseQuality: (quality) =>
      set((state) => {
        state.character.qualities[quality] -= 1;
      }),
    increaseTrack: (track) =>
      set((state) => {
        state.character.tracks[track] += 1;
      }),
    decreaseTrack: (track) =>
      set((state) => {
        state.character.tracks[track] -= 1;
      }),
    viewCharacter: () =>
      set(() => ({ route: "character" })),
    viewTracks: () =>
      set(() => ({ route: "tracks" })),
  }))
);

function initialCharacter() {
  return {
    name: "ribert",
    pronouns: "hehim",
    coffee: "milk",
    appearance: "yes",
    manifestation: "s",
    lifestyle: "e",
    qualities: {
      empathy: 0,
      duplicity: 0,
      dynamism: 0,
      attentiveness: 0,
      initiative: 0,
      subtleness: 0,
      presence: 0,
      persistence: 0,
      professionalism: 0,
    },
    anomaly: "Gun",
    reality: "Backbone",
    competency: "Barista",
    commendations: 0,
    demerits: 0,
    tracks: {
      realityTrigger: 0,
      anomalyQA1: 0,
      anomalyQA2: 0,
      anomalyQA3: 0,
      wlbAnomaly: 0,
      wlbReality: 0,
      wlbCompotency: 0,
    },
  };
}
