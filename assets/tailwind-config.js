      function applyTailwindConfig() {
        if (!window.tailwind) return;
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              fontFamily: {
                ar: ["Cairo", "Segoe UI", "Tahoma", "sans-serif"],
                de: ["Inter", "Segoe UI", "Arial", "sans-serif"],
              },
              colors: {
                brand: {
                  50: "#fbf6f5",
                  100: "#f5e6e3",
                  600: "#a85548",
                  700: "#8f4338",
                  800: "#73332a",
                  900: "#54231c",
                },
                tealAccent: {
                  50: "#ecfdf5",
                  600: "#007a3d",
                  700: "#065f46",
                },
              },
            },
          },
        };
      }