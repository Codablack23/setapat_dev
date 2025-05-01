import DesignService from '@/services/Designs';
import Favourite from '@/services/Favourite';
import { useCallback } from 'react';

type SuccessCallback = () => void;
type ErrorCallback = (errorMessage?: string) => void;

interface LikeSampleParams {
    onFinish?: SuccessCallback;   // Callback on successful reaction (like/unlike)
    onError?: ErrorCallback;      // Callback on error during the reaction
}

interface AddSampleToFavParams {
    onFinish?: SuccessCallback;   // Callback on successful favourite toggle
    onError?: ErrorCallback;      // Callback on error during the favourite toggle
    isFavourite: boolean;         // Indicates if the design sample is already marked as favourite
}

/**
 * Custom hook to manage reactions (like/unlike) and favourite status for a design sample.
 * 
 * @param sampleId - The ID of the design sample.
 * @returns Functions for reacting and toggling favourites, including click handler variants.
 */
export default function useSampleReaction(sampleId: string) {
    
    /**
     * Core logic to perform the like/unlike action.
     * 
     * @param params - Optional callback functions for success or error handling.
     */
    const reactToDesign = useCallback(async (params?: LikeSampleParams) => {
        // Call the API to react to the design sample (like or unlike)
        const res = await DesignService.react(sampleId);

        // Handle failure
        if (res.status === 'failed') {
            params?.onError?.(res.message);
            return;
        }

        // Success, invoke the onFinish callback if provided
        params?.onFinish?.();
    }, [sampleId]);

    /**
     * Core logic to toggle the favourite status of a design sample.
     * 
     * @param params - Optional callback functions and the current favourite status.
     */
    const toggleFavourite = useCallback(async (params?: AddSampleToFavParams) => {
        // If the sample is already a favourite, remove it
        if (params?.isFavourite) {
            const res = await Favourite.removeFavourite(sampleId);

            // Handle failure
            if (res.status === 'failed') {
                params?.onError?.(res.message);
                return;
            }

            // Success, invoke the onFinish callback
            params?.onFinish?.();
            return;
        }

        // If not a favourite, add it to favourites
        const res = await Favourite.addFavourite(sampleId);

        // Handle failure
        if (res.status === 'failed') {
            params?.onError?.(res.message);
            return;
        }

        // Success, invoke the onFinish callback
        params?.onFinish?.();
    }, [sampleId]);

    /**
     * Click handler wrapper for reactToDesign. Safe to use directly in button or UI events.
     * 
     * @param params - Optional callback functions for success or error handling.
     * @returns A click handler function that triggers reactToDesign with the provided params.
     */
    const reactClickHandler = useCallback(
        function (params?: LikeSampleParams) {
            return async function () {
                await reactToDesign(params);
            };
        },
        [reactToDesign]
    );

    /**
     * Click handler wrapper for toggleFavourite. Safe to use directly in button or UI events.
     * 
     * @param params - Optional callback functions for success or error handling, and current favourite state.
     * @returns A click handler function that triggers toggleFavourite with the provided params.
     */
    const toggleFavouriteClickHandler = useCallback(
        function (params?: AddSampleToFavParams) {
            return async function () {
                await toggleFavourite(params);
            };
        },
        [toggleFavourite]
    );

    return {
        reactToDesign,            // Core function to react (like/unlike) directly
        reactClickHandler,        // Wrapper for onClick usage to react to design
        toggleFavourite,          // Core function to toggle favourite status
        toggleFavouriteClickHandler // Wrapper for onClick usage to toggle favourite status
    };
}
