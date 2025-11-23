export type Anomalies = {
    name: string,
    abilities: Anomaly[]
}

type Anomaly = {
    abilityName: string,
    description: string,
    success: string,
    failure: string,
}

export type Reality = {
    name: string,
    features: Feature[]
}

type Feature = {
    name: string,
    description: string
}

export type Competency = {
    name: string,
    primeDirective: string,
    sanctionBehaviors: string[],
    initialRequisition: string,
    initialRequsitionDesc: string,
}