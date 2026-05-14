import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary fångade ett fel:', error, errorInfo);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-box">
          <h2>Något gick fel</h2>
          <p>Den här sidan kunde inte visas just nu. Testa att gå tillbaka eller välj en annan sida i menyn.</p>
        </section>
      );
    }

    return this.props.children;
  }
}
