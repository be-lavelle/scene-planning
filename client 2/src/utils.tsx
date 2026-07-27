import { parse } from 'uuid';
import questions from './questions.json'

export const defaultQuestions = () => {
    const cachedData = localStorage.getItem("cachedData");
    let listToReturn = []
    if (!cachedData) {
        listToReturn = defaultQuestionList
    } else {
        const parsedData = JSON.parse(cachedData);
        const now = new Date().getTime();
        if (now > parsedData.expirationDate) {
            localStorage.removeItem("cachedData");
            listToReturn = defaultQuestionList
        } else {
            listToReturn = parsedData.questions
        }
    }
    return listToReturn
}

export const defaultKinks = () => {
    const cachedData = localStorage.getItem("cachedData");
    let listToReturn = []
    if (!cachedData) {
        listToReturn = defaultKinkList
    } else {
        const parsedData = JSON.parse(cachedData);
        const now = new Date().getTime();
        if (now > parsedData.expirationDate) {
            localStorage.removeItem("cachedData");
            listToReturn = defaultKinkList
        } else {
            listToReturn = parsedData.kinks
        }
    }
    return listToReturn
}

export const allKinks = () => {
    let allKinkList = questions.kinks.map((k) => {
        return { name: k.name }
    })
    return allKinkList
}

const defaultKinkList = questions.kinks.filter((k) => {
    if (k.default === true) {
        return {
            name: k.name,
            value: "",
            giving: "",
            receiving: "",
            notes: ""
        }
    }
})

const defaultQuestionList = questions.questions.map((q) => {
    return { ...q, value: "" }
})