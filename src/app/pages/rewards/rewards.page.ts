import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonContent } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { AviosModalComponent } from '../../components/avios-modal/avios-modal.component';
import { AppFooterComponent } from '../../components/app-footer/app-footer.component';

@Component({
	selector: 'app-rewards',
	templateUrl: './rewards.page.html',
	styleUrls: ['./rewards.page.scss'],
	standalone: true,
	imports: [
		IonContent,
		AppHeaderComponent,
		AviosModalComponent,
		AppFooterComponent,
	],
	schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RewardsPage {
	isModalOpen = false;
	isLoading = true;
	isModalLoading = false;

	constructor() {
		// Simulate loading with 2-second delay
		setTimeout(() => {
			this.isLoading = false;
		}, 1000);

		window.addEventListener('openAviosModal', () => {
			this.isModalOpen = true;
			this.isModalLoading = true;
			// Simulate modal loading with 2-second delay
			setTimeout(() => {
				this.isModalLoading = false;
			}, 1000);
		});
	}
}
