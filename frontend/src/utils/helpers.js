/**
 * Creates an animated counter that increments from 0 to target value
 * @param {number} target - The target number to count to
 * @param {number} duration - Duration of animation in milliseconds
 * @param {function} callback - Callback function to update state with current value
 * @returns {function} Cleanup function to clear interval
 */
export const animateCounter = (target, duration, callback) => {
    const steps = 60
    const interval = duration / steps
    let currentStep = 0

    const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps
        const currentValue = Math.floor(target * progress)

        callback(currentValue)

        if (currentStep >= steps) {
            clearInterval(timer)
            callback(target)
        }
    }, interval)

    return () => clearInterval(timer)
}

/**
 * Validates if a file is an image
 * @param {File} file - File object to validate
 * @returns {boolean} True if file is a valid image
 */
export const isValidImage = (file) => {
    return file && file.type.startsWith('image/')
}

/**
 * Formats a number with commas for better readability
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
    return num.toLocaleString()
}

/**
 * Delays execution for smooth animations
 * @param {number} index - Index for calculating delay
 * @param {number} baseDelay - Base delay multiplier in seconds
 * @returns {string} CSS animation delay value
 */
export const getAnimationDelay = (index, baseDelay = 0.1) => {
    return `${index * baseDelay}s`
}
