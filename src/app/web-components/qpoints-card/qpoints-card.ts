import { skeletonStyles } from '../shared/skeleton-styles';
import { BaseCardComponent } from '../shared/base-card-component';

const styles = `
  :host {
    display: block;
  }

  .summary-card {
    background: var(--ion-color-white);
    border-radius: 16px;
    box-shadow: none;
    margin: 0 !important;
  }

  .card-content-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .skeleton-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 10px;
    width: 100%;
  }

  .content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 10px;
    width: 100%;
  }

  .value {
    color: var(--ion-color-dark);
    font-size: 2rem;
    font-weight: 300;
    line-height: 2rem;
  }

  .skeleton-value {
    height: 2rem;
    width: 120px;
  }

  .skeleton-chevron {
    width: 20px;
    height: 20px;
    border-radius: 50%;
  }

  ${skeletonStyles}
`;

export class QpointsCard extends BaseCardComponent {
	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this.render();
	}

	render() {
		if (!this.shadowRoot) return;

		this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="summary-card">
        <div class="card-content-container">
          <!-- Skeleton Loading -->
          <div class="skeleton-container content-hidden">
            <div class="skeleton-value skeleton"></div>
            <div class="skeleton-chevron skeleton"></div>
          </div>
          
          <!-- Actual Content -->
          <div class="content">
            <div class="card-content">
              <div class="value"><span class="label">0</span> Qpoints</div>
            </div>
            <ion-icon name="chevron-forward-outline"></ion-icon>
          </div>
        </div>
      </div>
    `;
		this.updateLoadingState();
	}
}

if (!customElements.get('qpoints-card')) {
	customElements.define('qpoints-card', QpointsCard);
}

