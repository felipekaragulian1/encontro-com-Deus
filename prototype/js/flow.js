(function () {
  var PRICE = 250;
  var K_QTY = "ecd_qty";
  var K_PERSONS = "ecd_persons";
  var K_ORDER = "ecd_order";

  function safeParse(json, fallback) {
    if (json == null || json === "") return fallback;
    try {
      return JSON.parse(json);
    } catch (e) {
      return fallback;
    }
  }

  window.ECD = {
    PRICE: PRICE,

    getQty: function () {
      var q = sessionStorage.getItem(K_QTY);
      return q ? parseInt(q, 10) : 0;
    },

    setQty: function (n) {
      sessionStorage.setItem(K_QTY, String(Math.max(1, Math.min(20, n))));
    },

    getPersons: function () {
      var v = safeParse(sessionStorage.getItem(K_PERSONS), []);
      return Array.isArray(v) ? v : [];
    },

    setPersons: function (arr) {
      sessionStorage.setItem(K_PERSONS, JSON.stringify(arr));
    },

    initPersonsFromQty: function () {
      var q = this.getQty();
      if (!q) return;
      var existing = this.getPersons();
      if (existing.length === q) return;
      var persons = [];
      for (var i = 0; i < q; i++) {
        persons.push(
          existing[i] || {
            blockA: {},
            blockB: {},
            blockC: {},
            blockD: {},
          }
        );
      }
      this.setPersons(persons);
    },

    savePerson: function (index, blocks) {
      var persons = this.getPersons();
      if (!persons[index]) persons[index] = {};
      if (blocks.blockA) persons[index].blockA = blocks.blockA;
      if (blocks.blockB) persons[index].blockB = blocks.blockB;
      if (blocks.blockC) persons[index].blockC = blocks.blockC;
      if (blocks.blockD) persons[index].blockD = blocks.blockD;
      this.setPersons(persons);
    },

    totalCents: function () {
      return this.getQty() * PRICE;
    },

    formatMoney: function (n) {
      return n.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },

    setOrder: function (obj) {
      sessionStorage.setItem(K_ORDER, JSON.stringify(obj));
    },

    getOrder: function () {
      return safeParse(sessionStorage.getItem(K_ORDER), null);
    },

    clearFlow: function () {
      sessionStorage.removeItem(K_QTY);
      sessionStorage.removeItem(K_PERSONS);
      sessionStorage.removeItem(K_ORDER);
    },

    ageFromBirth: function (isoDate) {
      if (!isoDate) return null;
      var d = new Date(isoDate);
      if (isNaN(d.getTime())) return null;
      var today = new Date();
      var age = today.getFullYear() - d.getFullYear();
      var m = today.getMonth() - d.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
      return age;
    },
  };
})();
