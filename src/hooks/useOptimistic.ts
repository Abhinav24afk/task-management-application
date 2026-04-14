import { useState, useCallback } from 'react';

interface UseOptimisticReturn<T> {
    state: T;
    setState: (value: T) => void;
    optimisticUpdate: (newValue: T, asyncFn: () => Promise<any>) => Promise<void>;
}

export function useOptimistic<T>(initialState: T): UseOptimisticReturn<T> {
    const [state, setState] = useState<T>(initialState);

    const optimisticUpdate = useCallback(
        async (newValue: T, asyncFn: () => Promise<any>) => {
            const previousValue = state;
            setState(newValue);

            try {
                await asyncFn();
            } catch (error) {
                setState(previousValue);
                throw error;
            }
        },
        [state]
    );

    return { state, setState, optimisticUpdate };
}
