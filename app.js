tsParticles.load("tsparticles", {
  background: { color: "transparent" },
  particles: {
    number: { value: 90 },
    color: { value: "#38bdf8" },
    links: {
      enable: true,
      color: "#38bdf8",
      distance: 150,
      opacity: 0.3
    },
    move: {
      enable: true,
      speed: 1
    },
    size: { value: 2 },
    opacity: { value: 0.6 }
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" }
    }
  }
});
