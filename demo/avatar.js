// Example conversational avatar state machine.
// Public demo pattern for the AI Digital Human showcase.

const STATES = ["idle", "listening", "thinking", "speaking"];

class DigitalHuman {
  constructor(name) {
    this.name = name;
    this.state = "idle";
    this.history = [];
  }

  setState(next) {
    if (!STATES.includes(next)) throw new Error("Unknown state: " + next);
    this.state = next;
    return this.state;
  }

  async respond(message) {
    this.setState("listening");
    this.history.push({ role: "user", message });
    this.setState("thinking");
    const reply = this.name + " heard: " + message;
    this.setState("speaking");
    this.history.push({ role: "assistant", message: reply });
    this.setState("idle");
    return reply;
  }
}

if (typeof module !== "undefined") module.exports = { DigitalHuman, STATES };
