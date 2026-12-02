import GlobalStyle from "./styles/GlobalStyle.tsx";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "./styles/theme.ts";
import { RouterProvider } from "react-router";
import GetRouter from "./router/GetRouter.tsx";
import { ThemeContext, type ThemeType } from "./contexts/theme/ThemeContext.ts";
import { useEffect, useState } from "react";
import { useThemeStore } from "./stores/themeStore.ts";

function App() {
    const [theme, setTheme] = useState<ThemeType>(() => {
        const savedTheme = localStorage.getItem("theme");
        return savedTheme === "dark" ? "dark" : "light";
    });

    const onChangeTheme = () => {
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    };

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);
    const { theme } = useThemeStore();

    return (
        <ThemeContext.Provider value={{ theme, onChangeTheme }}>
            <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
                <GlobalStyle />
                <RouterProvider router={GetRouter} />
            </ThemeProvider>
        </ThemeContext.Provider>
    <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
        <GlobalStyle />
        <RouterProvider router={GetRouter} />
    </ThemeProvider>
);
}

export default App;