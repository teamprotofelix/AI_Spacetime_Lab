(function (root) {
  'use strict';
  const key = 'genesis.program.records.v1';
  const latestKey = 'genesis.program.last.v1';
  const maxBytes = 1024 * 1024;
  const versions = {C: ['C02'], S: ['S01', 'S02'], I: ['I01', 'I02', 'I03'], V: ['V01', 'V02', 'V03']};
  const fields = ['id', 'project', 'question', 'roleId', 'role', 'evidence', 'prompt', 'response', 'verdict', 'assessment', 'date'];
  const roles = ['professor', 'theorist', 'math', 'simulator', 'reviewer'];
  const scalar = value => value === null || Number.isFinite(value) || (typeof value === 'string' && value.length <= 160);
  const map = value => value && Object.getPrototypeOf(value) === Object.prototype &&
    Object.entries(value).length <= 40 && Object.entries(value).every(([k, v]) =>
      k.length <= 100 && !/^(?:__proto__|prototype|constructor)$|(?:api.?key|token|password|secret|authorization)/i.test(k) && scalar(v));
  const validDate = date => typeof date === 'string' && Number.isFinite(Date.parse(date));
  const bytes = value => new TextEncoder().encode(value).length;

  function validSnapshot(s) {
    return Boolean(s && Object.keys(s).length === 8 && Object.hasOwn(versions, s.project) &&
      versions[s.project].includes(s.experiment) && s.modelVersion === '2.1' &&
      s.provenance === 'synthetic' && (s.seed === null || (Number.isSafeInteger(s.seed) && s.seed >= 0)) &&
      map(s.params) && map(s.metrics) && validDate(s.time));
  }

  function validRecord(record) {
    if (!record) return false;
    const hasPrediction = Object.hasOwn(record, 'prediction');
    return Boolean(Object.keys(record).length === fields.length + 1 + Number(hasPrediction) &&
      (!hasPrediction || (typeof record.prediction === 'string' && record.prediction.length <= 100000)) &&
      fields.every(k => typeof record[k] === 'string' && record[k].length <= 100000) &&
      /^[a-z0-9-]{16,64}$/i.test(record.id) && Object.hasOwn(versions, record.project) &&
      roles.includes(record.roleId) && record.question.trim() && validDate(record.date) &&
      (record.snapshot === null || (validSnapshot(record.snapshot) && record.snapshot.project === record.project)));
  }

  function validate(data) {
    if (!data || Object.keys(data).length !== 2 || data.schemaVersion !== 1 || !Array.isArray(data.records) || data.records.length > 500 ||
        !data.records.every(validRecord) || new Set(data.records.map(r => r.id)).size !== data.records.length) {
      throw new Error('지원 버전, 필수 필드, 프로젝트와 중복 ID를 확인해.');
    }
    return data.records;
  }

  function parse(text) {
    if (bytes(text) > maxBytes) throw new Error('JSON 백업은 최대 1 MiB까지 읽을 수 있어.');
    return validate(JSON.parse(text));
  }

  function records() {
    const raw = localStorage.getItem(key);
    return raw === null ? [] : parse(raw);
  }

  function serialize(records) {
    const data = {schemaVersion: 1, records};
    validate(data);
    const content = JSON.stringify(data);
    if (bytes(content) > maxBytes) throw new Error('보관함 크기 한도에 도달했어.');
    return content;
  }

  function update(fn) {
    const next = fn(records());
    localStorage.setItem(key, serialize(next));
    return next;
  }

  function importRecords(text) {
    const incoming = parse(text);
    return update(current => {
      const byId = new Map(current.map(r => [r.id, r]));
      for (const record of incoming) {
        const existing = byId.get(record.id);
        if (existing && !equal(existing, record)) throw new Error('이미 저장된 ID의 내용이 달라 가져오기를 중단했어.');
        byId.set(record.id, record);
      }
      return [...byId.values()].sort((a,b) => Date.parse(b.date) - Date.parse(a.date));
    });
  }

  function equal(a, b) {
    if (a === b) return true;
    return Boolean(a && b && typeof a === 'object' && typeof b === 'object' &&
      Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => Object.hasOwn(b, k) && equal(a[k], b[k])));
  }

  function saveSnapshot(snapshot) {
    if (!validSnapshot(snapshot)) throw new Error('실험 스냅샷 필드를 확인해.');
    localStorage.setItem(latestKey + '.' + snapshot.project, JSON.stringify(snapshot));
  }

  function latest(project) {
    try {
      const snapshot = JSON.parse(localStorage.getItem(latestKey + '.' + project));
      return validSnapshot(snapshot) && snapshot.project === project ? snapshot : null;
    } catch {
      return null;
    }
  }

  const api = {records, update, serialize, importRecords, saveSnapshot, latest, maxBytes};
  if (typeof module === 'object') module.exports = api;
  else root.ResearchArchive = api;
})(globalThis);
