var stokApp = new Vue({
  el: '#stok-app',
  data: {
    upbjjList: upbjjList,
    kategoriList: kategoriList,
    stok: JSON.parse(JSON.stringify(stokData)),

    filterUpbjj: '',
    filterKategori: '',
    filterMenipis: false,
    filterKosong: false,
    sortField: '',
    sortDir: 'asc',

    showTambah: false,
    showEdit: false,
    alertTambah: false,
    alertEdit: false,

    form: {
      kode: '', judul: '', kategori: '', upbjj: '',
      lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: ''
    },
    errors: {
      kode: '', judul: '', kategori: '', upbjj: '',
      lokasiRak: '', harga: '', qty: '', safety: ''
    },
    editForm: {},
    editIndex: null
  },

  computed: {
    stokFiltered() {
      let result = this.stok.slice();

      if (this.filterUpbjj) {
        result = result.filter(s => s.upbjj === this.filterUpbjj);
      }

      if (this.filterUpbjj && this.filterKategori) {
        result = result.filter(s => s.kategori === this.filterKategori);
      }

      if (this.filterMenipis && !this.filterKosong) {
        result = result.filter(s => s.qty < s.safety && s.qty > 0);
      }

      if (this.filterKosong && !this.filterMenipis) {
        result = result.filter(s => s.qty === 0);
      }

      if (this.filterMenipis && this.filterKosong) {
        result = result.filter(s => s.qty < s.safety);
      }

      if (this.sortField) {
        result.sort((a, b) => {
          let valA = a[this.sortField];
          let valB = b[this.sortField];
          if (typeof valA === 'string') valA = valA.toLowerCase();
          if (typeof valB === 'string') valB = valB.toLowerCase();
          if (valA < valB) return this.sortDir === 'asc' ? -1 : 1;
          if (valA > valB) return this.sortDir === 'asc' ? 1 : -1;
          return 0;
        });
      }

      return result;
    },

    jumlahAman() {
      return this.stok.filter(s => s.qty >= s.safety).length;
    },

    jumlahMenipis() {
      return this.stok.filter(s => s.qty > 0 && s.qty < s.safety).length;
    },

    jumlahKosong() {
      return this.stok.filter(s => s.qty === 0).length;
    }
  },

  watch: {
    filterUpbjj(newVal) {
      if (!newVal) this.filterKategori = '';
    },

    stok: {
      deep: true,
      handler(newVal) {
        var menipis = newVal.filter(s => s.qty < s.safety && s.qty > 0);
        var kosong = newVal.filter(s => s.qty === 0);
        if (menipis.length > 0 || kosong.length > 0) {
          console.log('[SITTA Watch] Stok kritis:', { menipis: menipis.length, kosong: kosong.length });
        }
      }
    }
  },

  methods: {
    statusClass(item) {
      if (item.qty === 0) return 'kosong';
      if (item.qty < item.safety) return 'menipis';
      return 'aman';
    },

    barWidth(item) {
      if (item.safety === 0) return '100%';
      var pct = Math.min((item.qty / item.safety) * 100, 100);
      return pct + '%';
    },

    formatRupiah(val) {
      return val.toLocaleString('id-ID');
    },

    resetFilter() {
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterMenipis = false;
      this.filterKosong = false;
      this.sortField = '';
      this.sortDir = 'asc';
    },

    openEdit(item) {
      this.editForm = Object.assign({}, item);
      this.editIndex = this.stok.findIndex(s => s.kode === item.kode);
      this.showEdit = true;
      this.alertEdit = false;
    },

    closeEdit() {
      this.showEdit = false;
      this.editForm = {};
      this.editIndex = null;
    },

    simpanEdit() {
      if (this.editIndex !== null) {
        Vue.set(this.stok, this.editIndex, Object.assign({}, this.editForm));
        this.alertEdit = true;
        setTimeout(() => { this.alertEdit = false; }, 2000);
      }
    },

    validateForm() {
      var e = this.errors;
      e.kode = !this.form.kode.trim() ? 'Kode MK wajib diisi' : '';
      e.judul = !this.form.judul.trim() ? 'Judul wajib diisi' : '';
      e.kategori = !this.form.kategori ? 'Pilih kategori' : '';
      e.upbjj = !this.form.upbjj ? 'Pilih UT-Daerah' : '';
      e.lokasiRak = !this.form.lokasiRak.trim() ? 'Lokasi rak wajib diisi' : '';
      e.harga = this.form.harga === '' || this.form.harga < 0 ? 'Harga tidak valid' : '';
      e.qty = this.form.qty === '' || this.form.qty < 0 ? 'Stok tidak valid' : '';
      e.safety = this.form.safety === '' || this.form.safety < 0 ? 'Safety stock tidak valid' : '';
      return Object.values(e).every(v => v === '');
    },

    tambahStok() {
      if (!this.validateForm()) return;

      var kodeExist = this.stok.some(s => s.kode === this.form.kode.trim().toUpperCase());
      if (kodeExist) {
        this.errors.kode = 'Kode MK sudah ada';
        return;
      }

      this.stok.push({
        kode: this.form.kode.trim().toUpperCase(),
        judul: this.form.judul.trim(),
        kategori: this.form.kategori,
        upbjj: this.form.upbjj,
        lokasiRak: this.form.lokasiRak.trim(),
        harga: Number(this.form.harga),
        qty: Number(this.form.qty),
        safety: Number(this.form.safety),
        catatanHTML: this.form.catatanHTML
      });

      this.alertTambah = true;
      setTimeout(() => {
        this.alertTambah = false;
        this.closeTambah();
      }, 1500);
    },

    closeTambah() {
      this.showTambah = false;
      this.form = { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:'', qty:'', safety:'', catatanHTML:'' };
      this.errors = { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:'', qty:'', safety:'' };
      this.alertTambah = false;
    }
  }
});
