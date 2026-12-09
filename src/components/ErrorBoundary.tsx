import { Component, type ReactNode } from 'react';
interface Props { children: ReactNode; fallback: ReactNode; resetKey?: string; }
/** Effects/render errors must not turn an entire route into a blank screen. */
export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(previous: Props) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
