var trackingApp = new Vue({
  el: '#tracking-app',
  data: {
    pengirimanList: pengirimanList,
    paketData: paketData,
    trackingList: Object.assign({}, trackingData),

    showFormDO: false,
    alertDO: false,

    formDO: {
      nim: '',
      nama: '',
      ekspedisi: '',
      paket: '',
      tanggalKirim: ''
    },
    errDO: {
      nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: ''
    }
  },

  computed: {
    nomorDoGenerated() {
      var tahun = new Date().getFullYear();
      var keys = Object.keys(this.trackingList);
      var seq = keys.length + 1;
      return 'DO' + tahun + '-' + String(seq).padStart(3, '0');
    },

    paketTerpilih() {
      if (!this.formDO.paket) return null;
      return this.paketData.find(p => p.kode === this.formDO.paket) || null;
    },

    jumlahTerkirim() {
      return Object.values(this.trackingList).filter(d => d.status === 'Terkirim').length;
    },

    jumlahDalamPerjalanan() {
      return Object.values(this.trackingList).filter(d => d.status === 'Dalam Perjalanan').length;
    },

    totalNilaiDO() {
      return Object.values(this.trackingList).reduce(function(acc, d) { return acc + d.total; }, 0);
    }
  },

  watch: {
    'formDO.paket'(newVal) {
      if (newVal) {
        var paket = this.paketData.find(p => p.kode === newVal);
        if (paket) {
          console.log('[SITTA Watch] Paket dipilih:', paket.nama, '| Harga:', paket.harga);
        }
      }
    },

    trackingList: {
      deep: true,
      handler(newVal) {
        var total = Object.keys(newVal).length;
        console.log('[SITTA Watch] Total DO diperbarui:', total);
      }
    }
  },

  methods: {
    formatRupiah(val) {
      return Number(val).toLocaleString('id-ID');
    },

    namaEkspedisi(kode) {
      var found = this.pengirimanList.find(p => p.kode === kode);
      return found ? found.nama : kode;
    },

    namaPaket(kode) {
      var found = this.paketData.find(p => p.kode === kode);
      return found ? found.nama : kode;
    },

    statusDOClass(status) {
      if (status === 'Terkirim') return 'do-badge-terkirim';
      if (status === 'Dalam Perjalanan') return 'do-badge-perjalanan';
      return 'do-badge-proses';
    },

    setHariIni() {
      var now = new Date();
      var y = now.getFullYear();
      var m = String(now.getMonth() + 1).padStart(2, '0');
      var d = String(now.getDate()).padStart(2, '0');
      this.formDO.tanggalKirim = y + '-' + m + '-' + d;
    },

    validateDO() {
      var e = this.errDO;
      e.nim = !this.formDO.nim.trim() ? 'NIM wajib diisi' : '';
      e.nama = !this.formDO.nama.trim() ? 'Nama wajib diisi' : '';
      e.ekspedisi = !this.formDO.ekspedisi ? 'Pilih ekspedisi' : '';
      e.paket = !this.formDO.paket ? 'Pilih paket bahan ajar' : '';
      e.tanggalKirim = !this.formDO.tanggalKirim ? 'Tanggal kirim wajib diisi' : '';
      return Object.values(e).every(function(v) { return v === ''; });
    },

    buatDO() {
      if (!this.validateDO()) return;

      var paket = this.paketData.find(p => p.kode === this.formDO.paket);
      var nomorDO = this.nomorDoGenerated;
      var now = new Date();
      var waktu = now.getFullYear() + '-' +
        String(now.getMonth()+1).padStart(2,'0') + '-' +
        String(now.getDate()).padStart(2,'0') + ' ' +
        String(now.getHours()).padStart(2,'0') + ':' +
        String(now.getMinutes()).padStart(2,'0') + ':' +
        String(now.getSeconds()).padStart(2,'0');

      Vue.set(this.trackingList, nomorDO, {
        nim: this.formDO.nim.trim(),
        nama: this.formDO.nama.trim(),
        status: 'Dalam Perjalanan',
        ekspedisi: this.formDO.ekspedisi,
        tanggalKirim: this.formDO.tanggalKirim,
        paket: this.formDO.paket,
        total: paket ? paket.harga : 0,
        perjalanan: [
          { waktu: waktu, keterangan: 'DO dibuat · Menunggu pickup ekspedisi' }
        ]
      });

      this.alertDO = true;
      setTimeout(function() {
        trackingApp.alertDO = false;
        trackingApp.tutupForm();
      }, 2000);
    },

    tutupForm() {
      this.showFormDO = false;
      this.formDO = { nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: '' };
      this.errDO = { nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: '' };
      this.alertDO = false;
    }
  }
});
