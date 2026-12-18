(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const timeMin = -1;
  const timeMax = 3.2;
  const plotLeft = 58;
  const plotRight = 570;
  const plotTop = 24;
  const plotBottom = 188;
  const voltageMin = -20;
  const voltageMax = 80;

  document.querySelectorAll("[data-rheotome]").forEach((root) => {
    const angle = root.querySelector("[data-angle]");
    const speed = root.querySelector("[data-speed]");
    const distance = root.querySelector("[data-distance]");
    const waveform = root.querySelector("[data-waveform]");
    const samples = root.querySelector("[data-samples]");
    const sampleLine = root.querySelector("[data-sample-line]");
    const samplePoint = root.querySelector("[data-sample-point]");
    const recContact = root.querySelector("[data-rec-contact]");
    const pointer = root.querySelector("[data-pointer]");
    const electrode = root.querySelector("[data-electrode]");
    const electrodeLabel = root.querySelector("[data-electrode-label]");
    const wave = root.querySelector("[data-wave]");
    const sweepStatus = root.querySelector("[data-sweep-status]");
    const sampleMap = new Map();
    let sweepTimer;

    const xForTime = (time) =>
      plotLeft + ((time - timeMin) / (timeMax - timeMin)) * (plotRight - plotLeft);
    const yForVoltage = (volts) =>
      plotBottom - ((volts - voltageMin) / (voltageMax - voltageMin)) * (plotBottom - plotTop);

    function response(time) {
      if (time < 0 || time > 2.4) return 0;
      const spike = 78 * Math.exp(-0.5 * ((time - 0.48) / 0.22) ** 2);
      const undershoot = -14 * Math.exp(-0.5 * ((time - 1.55) / 0.38) ** 2);
      return spike + undershoot;
    }

    function renderWaveform() {
      const points = [];
      for (let t = timeMin; t <= timeMax; t += 0.025) {
        const x = xForTime(t);
        const y = yForVoltage(response(t));
        points.push(`${points.length ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      waveform.setAttribute("d", points.join(" "));

      samples.replaceChildren();
      sampleMap.forEach(({ time, value }) => {
        const point = document.createElementNS(SVG_NS, "circle");
        point.setAttribute("cx", xForTime(time).toFixed(1));
        point.setAttribute("cy", yForVoltage(value).toFixed(1));
        point.setAttribute("r", "3.4");
        point.setAttribute("class", "rheotome-swept-point");
        samples.append(point);
      });
    }

    function stopSweep() {
      if (sweepTimer) window.clearInterval(sweepTimer);
      sweepTimer = undefined;
    }

    function update() {
      const angleDeg = Number(angle.value);
      const revolutionsPerSecond = Number(speed.value);
      const distanceMm = Number(distance.value);
      const velocityMmPerMs = 30;
      const delayMs = (angleDeg / 360) * (1000 / revolutionsPerSecond);
      const travelMs = distanceMm / velocityMmPerMs;
      const timeAfterArrival = delayMs - travelMs;
      const voltage = response(timeAfterArrival);
      const recRadians = ((angleDeg - 90) * Math.PI) / 180;
      const recX = 110 + distanceMm * 6;
      const waveX = Math.max(110, Math.min(550, 110 + velocityMmPerMs * delayMs * 6));

      root.querySelector("[data-angle-value]").textContent =
        `${Number.isInteger(angleDeg) ? angleDeg : angleDeg.toFixed(1)}°`;
      root.querySelector("[data-speed-value]").textContent =
        `${revolutionsPerSecond} rev/s (${(1000 / revolutionsPerSecond).toFixed(0)} ms/turn)`;
      root.querySelector("[data-distance-value]").textContent = `${distanceMm} mm`;
      root.querySelector("[data-delay-readout]").textContent =
        `Recording delay: ${delayMs.toFixed(2)} ms`;
      root.querySelector("[data-travel-readout]").textContent =
        `Travel time: ${travelMs.toFixed(2)} ms`;

      if (timeAfterArrival < 0) {
        root.querySelector("[data-sample-readout]").textContent =
          `The recording contact closes ${Math.abs(timeAfterArrival).toFixed(2)} ms before the impulse arrives.`;
      } else if (voltage === 0) {
        root.querySelector("[data-sample-readout]").textContent =
          "The contact closes after the brief modelled response has passed.";
      } else {
        root.querySelector("[data-sample-readout]").textContent =
          `The sample is ${timeAfterArrival.toFixed(2)} ms after arrival (illustrative response: ${voltage.toFixed(0)} mV).`;
      }

      pointer.setAttribute("transform", `rotate(${angleDeg} 180 112)`);
      recContact.setAttribute(
        "cx",
        (180 + Math.cos(recRadians) * 87).toFixed(1)
      );
      recContact.setAttribute(
        "cy",
        (112 + Math.sin(recRadians) * 87).toFixed(1)
      );
      electrode.setAttribute("x1", recX);
      electrode.setAttribute("x2", recX);
      electrodeLabel.setAttribute("x", recX);
      wave.setAttribute("cx", waveX.toFixed(1));

      const sampleX = Math.max(plotLeft, Math.min(plotRight, xForTime(timeAfterArrival)));
      const sampleY = yForVoltage(voltage);
      sampleLine.setAttribute("x1", sampleX.toFixed(1));
      sampleLine.setAttribute("x2", sampleX.toFixed(1));
      samplePoint.setAttribute("cx", sampleX.toFixed(1));
      samplePoint.setAttribute("cy", sampleY.toFixed(1));
    }

    function clearSamples() {
      sampleMap.clear();
      renderWaveform();
      sweepStatus.textContent = "Repeated samples will appear as dots.";
    }

    function beginSweep() {
      stopSweep();
      clearSamples();
      const distanceMm = Number(distance.value);
      const revolutionsPerSecond = Number(speed.value);
      const travelMs = distanceMm / 30;
      const maxDelay = travelMs + 2.6;
      const maxAngle = Math.min(340, (maxDelay * revolutionsPerSecond * 360) / 1000);
      let step = 0;
      const steps = 80;

      sweepStatus.textContent = "Sampling the response at successive delays…";
      sweepTimer = window.setInterval(() => {
        const fraction = step / (steps - 1);
        angle.value = String(Math.round(maxAngle * fraction * 10) / 10);
        update();
        const delayMs = (Number(angle.value) / 360) * (1000 / revolutionsPerSecond);
        const timeAfterArrival = delayMs - travelMs;
        sampleMap.set(step, {
          time: timeAfterArrival,
          value: response(timeAfterArrival),
        });
        renderWaveform();
        step += 1;
        if (step >= steps) {
          stopSweep();
          sweepStatus.textContent = "Done — each dot is one repeated sample.";
        }
      }, 45);
    }

    [angle, speed, distance].forEach((input) => {
      input.addEventListener("input", () => {
        stopSweep();
        if (input !== angle) clearSamples();
        update();
      });
    });
    root.querySelector("[data-sweep]").addEventListener("click", beginSweep);
    root.querySelector("[data-clear]").addEventListener("click", clearSamples);

    renderWaveform();
    update();
  });
})();
