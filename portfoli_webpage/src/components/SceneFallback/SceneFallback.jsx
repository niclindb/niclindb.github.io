import { Component } from 'react';
import { sections } from '../../content';
import SectionContent from '../ContentPanel/SectionContent';
import Intro from '../Intro/Intro';
import './SceneFallback.css';

// Plain HTML version of the bubble content, shown when the 3D scene fails
// (e.g. WebGL is unavailable, the browser drops it, or an asset can't be
// fetched).
export function SceneFallback() {
  return (
    <div className="scene-fallback">
      <article className="scene-fallback__sheet">
        <Intro />
        {sections.map((section) => (
          <section key={section.label} id={section.slug} className="scene-fallback__section">
            <SectionContent section={section} />
          </section>
        ))}
      </article>
    </div>
  );
}

export default class SceneErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('3D scene failed to load, showing fallback:', error);
    this.props.onError?.();
  }

  render() {
    return this.state.hasError ? <SceneFallback /> : this.props.children;
  }
}
