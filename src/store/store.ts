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
  notes: string | null;
}

export type Tracks = {
  realityTrigger: number;
  relationships: Relationship[];
  anomalyQA1: number;
  anomalyQA2: number;
  anomalyQA3: number;
  wlbAnomaly: number;
  wlbReality: number;
  wlbCompotency: number;
};

export type Relationship = {
  relationshipName: string;
  relationshipPlayer: string;
  value: number;
}

export type Qualities = {
  empathy: number;
  duplicity: number;
  dynamism: number;
  attentiveness: number;
  initiative: number;
  subtleness: number;
  presence: number;
  persistence: number;
  professionalism: number;
};

type CharacterState = {
  character: Character;
  route: "character" | "tracks" | "notes";
};

export type QualityKey = keyof Qualities;
export type TrackKey = keyof Tracks;
export type CharacterKey = keyof Character;

type CharacterActions = {
  setName: (name: string) => void;
  setPronouns: (name: string) => void;
  setCoffee: (name: string) => void;
  setAppearance: (name: string) => void;
  setManifestation: (name: string) => void;
  setAnomaly: (name: string) => void;
  setReality: (name: string) => void;
  setCompotency: (name: string) => void;
  increaseCharDesc: (quality: CharacterKey) => void;
  decreaseCharDesc: (quality: CharacterKey) => void;
  increaseQuality: (quality: QualityKey) => void;
  decreaseQuality: (quality: QualityKey) => void;
  increaseTrack: (track: TrackKey) => void;
  decreaseTrack: (track: TrackKey) => void;
  setRelationshipName: (name: string, index: number) => void;
  setRelationshipPlayer: (name: string, index: number) => void;
  incrementRelationship: (index: number) => void;
  decrementRelationship: (index: number) => void;
  updateNotes: (notes: string) => void;
  viewCharacter: () => void;
  viewTracks: () => void;
  viewNotes: () => void;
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
    setAnomaly: (anomaly) =>
      set((state) => ({
        character: { ...state.character, anomaly: anomaly },
      })),
    setReality: (reality) =>
      set((state) => ({
        character: { ...state.character, reality: reality },
      })),
    setCompotency: (competency) =>
      set((state) => ({
        character: { ...state.character, competency: competency },
      })),
    increaseCharDesc: (char) =>
      set((state) => {
        state.character[char] += 1;
      }),
    decreaseCharDesc: (char) =>
      set((state) => {
        state.character[char] -= 1;
      }),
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
    setRelationshipName: (name, index) =>
      set((state) => {
        state.character.tracks.relationships[index] = {
          ...state.character.tracks.relationships[index],
          relationshipName: name
        }
      }),
    setRelationshipPlayer: (name, index) =>
      set((state) => {
        state.character.tracks.relationships[index] = {
          ...state.character.tracks.relationships[index],
          relationshipPlayer: name
        }
      }),
    incrementRelationship: (index) =>
      set((state) => {
        state.character.tracks.relationships[index] = {
          ...state.character.tracks.relationships[index],
          value: state.character.tracks.relationships[index].value + 1
        }
      }),
    decrementRelationship: (index) =>
      set((state) => {
        state.character.tracks.relationships[index] = {
          ...state.character.tracks.relationships[index],
          value: state.character.tracks.relationships[index].value - 1
        }
      }),
    updateNotes: (notes) =>
      set(() => ({ notes: notes })),
    viewCharacter: () =>
      set(() => ({ route: "character" })),
    viewTracks: () =>
      set(() => ({ route: "tracks" })),
    viewNotes: () =>
      set(() => ({ route: "notes" })),
  }))
);

function initialCharacter(): Character {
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
      relationships: [{
        relationshipName: "RELATIONSHIP 1",
        relationshipPlayer: "PLAYER NAME",
        value: 0
      },
    {
        relationshipName: "RELATIONSHIP 2",
        relationshipPlayer: "PLAYER NAME",
        value: 0
      },
    {
        relationshipName: "RELATIONSHIP 3",
        relationshipPlayer: "PLAYER NAME",
        value: 0
      }],
      anomalyQA1: 0,
      anomalyQA2: 0,
      anomalyQA3: 0,
      wlbAnomaly: 0,
      wlbReality: 0,
      wlbCompotency: 0,
    },
    notes: null
  };
}
