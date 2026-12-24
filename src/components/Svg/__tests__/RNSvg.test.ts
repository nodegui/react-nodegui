import {
  createSvgElement,
  SvgRectProps,
  SvgCircleProps,
  SvgPathProps,
} from "../RNSvg";
import { Svg, Rect, Circle, Path } from "../index";

/**
 * These tests exercise the SVG serialization logic. They do not require the
 * native Qt bindings, since `createSvgElement` / `toSvgString` are pure
 * functions backed by `Component`.
 */
describe("Svg serialization", () => {
  it("serializes a self-closing rect with attributes", () => {
    const rect = createSvgElement("rect", {
      x: 10,
      y: 10,
      width: 100,
      height: 50,
      fill: "#fc2e1c",
    } as SvgRectProps);
    expect(rect.toSvgString()).toBe(
      '<rect x="10" y="10" width="100" height="50" fill="#fc2e1c"/>'
    );
  });

  it("serializes nested children inside an svg root", () => {
    const svg = createSvgElement("svg", {
      width: 160,
      height: 120,
      viewBox: "0 0 160 120",
    });
    const rect = createSvgElement("rect", {
      x: 10,
      y: 10,
      width: 140,
      height: 100,
      fill: "#20242a",
    } as SvgRectProps);
    svg.appendChild(rect);
    expect(svg.toSvgString()).toBe(
      '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120"><rect x="10" y="10" width="140" height="100" fill="#20242a"/></svg>'
    );
  });

  it("renders true-valued boolean attributes without a value", () => {
    const path = createSvgElement("path", {
      d: "M0 0",
      fill: true,
    } as SvgPathProps);
    expect(path.toSvgString()).toBe('<path d="M0 0" fill/>');
  });

  it("escapes attribute values", () => {
    const rect = createSvgElement("rect", {
      fill: 'he said "hi"',
    } as SvgRectProps);
    expect(rect.toSvgString()).toBe('<rect fill="he said &quot;hi&quot;"/>');
  });

  it("converts camelCase props to kebab-case SVG attributes", () => {
    const circle = createSvgElement("circle", {
      strokeWidth: 8,
      strokeLinecap: "round",
      fillOpacity: 0.5,
    } as SvgCircleProps);
    expect(circle.toSvgString()).toBe(
      '<circle stroke-width="8" stroke-linecap="round" fill-opacity="0.5"/>'
    );
  });

  it("serializes style object to a style attribute", () => {
    const rect = createSvgElement("rect", {
      style: { fill: "#20242a", strokeWidth: 2 },
    } as SvgRectProps);
    expect(rect.toSvgString()).toBe(
      '<rect style="fill:#20242a;stroke-width:2"/>'
    );
  });

  it("omits null/undefined/false props", () => {
    const rect = createSvgElement("rect", {
      x: 10,
      y: undefined,
      rx: null,
      visible: false,
    } as unknown as SvgRectProps);
    expect(rect.toSvgString()).toBe('<rect x="10"/>');
  });

  it("serializes text children", () => {
    const text = createSvgElement("text", { children: "hello" });
    expect(text.toSvgString()).toBe("<text>hello</text>");
  });
});

describe("Svg component exports", () => {
  it("exposes the Svg root component and shape components", () => {
    expect(Svg).toBeDefined();
    expect(Rect).toBeDefined();
    expect(Circle).toBeDefined();
    expect(Path).toBeDefined();
  });
});
