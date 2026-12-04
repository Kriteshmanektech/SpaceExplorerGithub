import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Apod } from '../types';

const KEY = 'saved-apods';

type SavedValue = {
    saved: Apod[];
    loaded: boolean;
    isSaved: (id: string) => boolean;
    toggleSave: (a: Apod) => void;
};
const SavedContext = createContext<SavedValue>(null!);

export function SavedProvider({ children }: { children: React.ReactNode }) {
    const [saved, setSaved] = useState<Apod[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        AsyncStorage.getItem(KEY)
            .then((json) => { if (json) setSaved(JSON.parse(json)); })
            .finally(() => setLoaded(true));
    }, []);

    const toggleSave = (a: Apod) => {
        setSaved((list) => {
            const next = list.some((x) => x.id === a.id) ? list.filter((x) => x.id !== a.id) : [a, ...list];
            AsyncStorage.setItem(KEY, JSON.stringify(next));
            return next;
        });
    };

    const isSaved = (id: string) => saved.some((x) => x.id === id);

    return (
        <SavedContext.Provider value={{ saved, loaded, isSaved, toggleSave }}>
            {children}
        </SavedContext.Provider>
    );
}

export const useSaved = () => useContext(SavedContext);