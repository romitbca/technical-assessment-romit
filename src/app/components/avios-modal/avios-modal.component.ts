import { Component, Input, Output, EventEmitter, HostListener, OnDestroy, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Transaction {
	title: string;
	date: string;
	status: string;
	points: string;
}

interface AviosData {
	totalBalance: number;
	transactions: Transaction[];
}

@Component({
	selector: 'app-avios-modal',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './avios-modal.component.html',
	styleUrls: ['./avios-modal.component.scss']
})
export class AviosModalComponent implements OnDestroy {
	@Input() set isOpen(value: boolean) {
		if (this._isOpen !== value) {
			this._isOpen = value;
			this.toggleBodyScroll(value);
		}
	}
	get isOpen(): boolean {
		return this._isOpen;
	}
	private _isOpen = false;

	@Input() loading = false;
	@Output() isOpenChange = new EventEmitter<boolean>();

	// Local data for Avios balance and transactions
	private readonly aviosData: AviosData = {
		totalBalance: 267,
		transactions: [
			{ title: 'Spent at other partners', date: '07 May 2025', status: 'Completed', points: '+26' },
			{ title: 'Spent at other partners', date: '19 January 2025', status: 'Completed', points: '+19' },
			{ title: 'Spent at other partners', date: '19 January 2025', status: 'Completed', points: '+104' },
			{ title: 'Spent at other partners', date: '15 December 2024', status: 'Completed', points: '+150' },
			{ title: 'Spent at other partners', date: '10 November 2024', status: 'Completed', points: '+75' },
		]
	};

	get totalAvios(): number {
		return this.aviosData.totalBalance;
	}

	get transactions(): Transaction[] {
		return this.aviosData.transactions;
	}

	constructor(private renderer: Renderer2) { }

	private toggleBodyScroll(isOpen: boolean): void {
		if (isOpen) {
			this.renderer.setStyle(document.body, 'overflow', 'hidden');
		} else {
			this.renderer.removeStyle(document.body, 'overflow');
		}
	}

	@HostListener('document:keydown.escape')
	handleEscape(): void {
		if (this.isOpen) {
			this.close();
		}
	}

	close(): void {
		this.isOpen = false;
		this.isOpenChange.emit(false);
	}

	onBackdropClick(event: MouseEvent): void {
		if (event.target === event.currentTarget) {
			this.close();
		}
	}

	ngOnDestroy(): void {
		// Clean up: restore body scroll
		this.renderer.removeStyle(document.body, 'overflow');
	}
}

