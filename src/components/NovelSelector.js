class NovelSelector extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section class="p-8 bg-white rounded-xl shadow-lg m-4">
                <h1 class="text-2xl font-bold text-blue-600 mb-4">Kite App</h1>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="border-2 border-gray-200 p-4 rounded-lg hover:border-blue-500 cursor-pointer transition">
                        <h2 class="font-semibold">Select A Novel</h2>
                        <p class="text-sm text-gray-500">Our first scenario.</p>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('novel-selector', NovelSelector);