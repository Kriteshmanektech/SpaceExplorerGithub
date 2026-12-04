export const light = {
    bg: '#EDEBFA',
    card: 'rgba(255,255,255,0.55)',
    border: 'rgba(255,255,255,0.85)',
    sheet: 'rgba(255,255,255,0.94)',
    bar: 'rgba(255,255,255,0.85)',
    text: '#16163A',
    muted: '#55557E',
    accent: '#4B4DE8',
    onAccent: '#FFFFFF',
    heart: '#B86E00',
    statA: '#4B4DE8',
    statB: '#D9622B',
};

export const dark: typeof light = {
    bg: '#0B0C1E',
    card: 'rgba(255,255,255,0.07)',
    border: 'rgba(255,255,255,0.16)',
    sheet: 'rgba(20,22,48,0.97)',
    bar: 'rgba(20,22,48,0.92)',
    text: '#EEF0FF',
    muted: '#A8AAD6',
    accent: '#8B8DFF',
    onAccent: '#0B0C1E',
    heart: '#FFB547',
    statA: '#4B4DE8',
    statB: '#D9622B',
};

export type Colors = typeof light;

export const font = {
    display: 'BricolageGrotesque-ExtraBold',
    bold: 'BricolageGrotesque-Bold',
    semi: 'BricolageGrotesque-SemiBold',
    body: 'BricolageGrotesque-Regular',
    serif: 'Newsreader-Regular',
};