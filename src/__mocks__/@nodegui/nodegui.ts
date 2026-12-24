/**
 * Jest manual mock for @nodegui/nodegui.
 *
 * The real native bindings (nodegui_core.node) cannot load in this environment
 * because the Qt shared libraries are not present. Only the SVG serialization
 * logic is exercised by these tests, so we provide lightweight stand-ins.
 */

export class Component {
  native: any = null;
  constructor(_native?: any) {}
}
export type NativeElement = { type: "native"; [key: string]: any };
export type NativeRawPointer<T extends string> = Record<T, unknown>;

export class QWidgetSignals {}
export class QSvgWidget extends Component {
  constructor(_native?: any) {
    super({ type: "native" });
  }
  load(_file: string | Buffer): void {
    // noop in test environment
  }
}
export class QWidget extends Component {}
export class QPixmap {}
export class QSize {}
export class QColor {}
export class QIcon {}
export class QCursor {}
export class QDialog {}
export class FlexLayout {}
export class QLayout {}

export const WidgetEventTypes = {};
export const QWidgetSignalsConst = QWidgetSignals;
export const AspectRatioMode = {};
export const TransformationMode = {};
export const WindowState = {};
export const CursorShape = {};
export const WidgetEventTypesEnum = {};
export const QObjectSignals = {};

export function addEventListener() {}
export function removeEventListener() {}
