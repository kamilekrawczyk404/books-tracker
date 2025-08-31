type LayoutKey = 'gap' | 'padding' | 'margin' | 'font' | 'verticalPadding';

type LayoutProperties = {
    [K in LayoutKey]: {
        extraSmall?: string,
        small: string,
        medium: string,
        large: string,
        extraLarge: string
    }
}

export const layoutProperties: LayoutProperties = {
    gap: {
        small: "gap-1",
        medium: "gap-2",
        large: "gap-4",
        extraLarge: "gap-6"
    },
    padding: {
        small: "p-1 md:p-2",
        medium: "p-2 md:p-3",
        large: "p-4 md:p-6",
        extraLarge: "p-6 md:p-8"
    },
    verticalPadding: {
        small: "py-1 md:py-2",
        medium: "py-2 md:py-3",
        large: "py-4 md:py-6",
        extraLarge: "py-6 md:py-8"
    },
    margin: {
        small: "m-1 md:m-2",
        medium: "m-2 md:m-3",
        large: "m-4 md:m-6",
        extraLarge: "m-6 md:m-8"
    },
    font: {
        extraSmall: 'text-[.85rem]',
        small: 'text-xs',
        medium: 'text-sm',
        large: "text-md md:text-lg",
        extraLarge: "text-lg md:text-2xl"
    }
}