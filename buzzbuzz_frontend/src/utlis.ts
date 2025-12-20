import DOMPurify from 'dompurify';

/**
 * Sanitizes a string of HTML using DOMPurify.
 * Use this before injecting unknown content into dangerouslySetInnerHTML.
 * @param dirty The potentially unsafe HTML string
 * @returns Clean HTML string
 */
export const sanitizeHTML = (dirty: string): string => {
    return DOMPurify.sanitize(dirty);
};
