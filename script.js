document.addEventListener("DOMContentLoaded", function() {
    var darkScheme = window.matchMedia("(prefers-color-scheme: dark)");

    function particleColors() {
        return darkScheme.matches
            ? { particle: "#6cb2ff", line: "#6cb2ff" }
            : { particle: "#007bff", line: "#007bff" };
    }

    function initParticles() {
        var colors = particleColors();

        particlesJS("particles-js", {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": colors.particle
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": {
                        "enable": false,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 5,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": colors.line,
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "window",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 1
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    function hexToRgb(hex) {
        var match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return match ? {
            r: parseInt(match[1], 16),
            g: parseInt(match[2], 16),
            b: parseInt(match[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    /* Recolor the particles when the device switches between light and dark mode */
    function updateParticleColors() {
        var instance = window.pJSDom && window.pJSDom[0];
        if (!instance || !instance.pJS) {
            return;
        }

        var pJS = instance.pJS;
        var colors = particleColors();

        pJS.particles.color.value = colors.particle;
        pJS.particles.line_linked.color = colors.line;
        pJS.particles.line_linked.color_rgb_line = hexToRgb(colors.line);
        pJS.fn.particlesRefresh();
    }

    initParticles();

    if (typeof darkScheme.addEventListener === "function") {
        darkScheme.addEventListener("change", updateParticleColors);
    } else if (typeof darkScheme.addListener === "function") {
        darkScheme.addListener(updateParticleColors);
    }
});
