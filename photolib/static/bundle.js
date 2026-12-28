var co = Array.isArray, wu = Array.prototype.indexOf, Ks = Array.prototype.includes, uo = Array.from, yu = Object.defineProperty, Tr = Object.getOwnPropertyDescriptor, xu = Object.getOwnPropertyDescriptors, Ki = Object.prototype, ku = Array.prototype, cl = Object.getPrototypeOf, Ol = Object.isExtensible;
function Su(e) {
  return typeof e == "function";
}
const Lt = () => {
};
function Mu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Wi() {
  var e, t, a = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: a, resolve: e, reject: t };
}
function ul(e, t, a = !1) {
  return e === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function dr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const a = [];
  for (const r of e)
    if (a.push(r), a.length === t) break;
  return a;
}
const pn = 2, zr = 4, fo = 8, Gi = 1 << 24, Qn = 16, ea = 32, Ia = 64, Bo = 128, $n = 512, un = 1024, dn = 2048, ua = 4096, Pn = 8192, qn = 16384, _r = 32768, qo = 1 << 25, Da = 65536, Ws = 1 << 17, Eu = 1 << 18, Fr = 1 << 19, Tu = 1 << 20, ba = 1 << 25, pr = 65536, Gs = 1 << 21, Ar = 1 << 22, Va = 1 << 23, fr = Symbol("$state"), Au = Symbol("legacy props"), Ru = Symbol(""), Xi = Symbol("attributes"), Ho = Symbol("class"), Yo = Symbol("style"), Uo = Symbol("text"), Fs = Symbol("form reset"), ms = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Pu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Vi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function zu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Cu(e, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Lu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ou() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Nu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Iu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Du(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Fu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ju() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Bu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function qu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Hu = 1, Yu = 2, Zi = 4, Uu = 8, Ku = 16, Wu = 1, Gu = 4, Xu = 8, Vu = 16, Zu = 1, Ju = 2, Qu = 4, Ji = 1, $u = 2, cn = Symbol("uninitialized"), ed = "http://www.w3.org/1999/xhtml";
function td() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function nd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ad() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Qi(e) {
  return e === this.v;
}
function rd(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function $i(e) {
  return !rd(e, this.v);
}
const sd = [];
function Nl(e, t = !1, a = !1) {
  return js(e, /* @__PURE__ */ new Map(), "", sd, null, a);
}
function js(e, t, a, r, s = null, o = !1) {
  if (typeof e == "object" && e !== null) {
    var l = t.get(e);
    if (l !== void 0) return l;
    if (e instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(e)
    );
    if (e instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(e)
    );
    if (co(e)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, i), s !== null && t.set(s, i);
      for (var c = 0; c < e.length; c += 1) {
        var u = e[c];
        c in e && (i[c] = js(u, t, a, r, null, o));
      }
      return i;
    }
    if (cl(e) === Ki) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var d of Object.keys(e))
        i[d] = js(
          // @ts-expect-error
          e[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (e instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(e)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    e.toJSON == "function" && !o)
      return js(
        /** @type {T & { toJSON(): any } } */
        e.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        e
      );
  }
  if (e instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      e
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(e)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      e
    );
  }
}
let wn = null;
function Cr(e) {
  wn = e;
}
function St(e, t = !1, a) {
  wn = {
    p: wn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      kt
    ),
    l: null
  };
}
function Mt(e) {
  var t = (
    /** @type {ComponentContext} */
    wn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      bc(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, wn = t.p, e ?? /** @type {T} */
  {};
}
function ec() {
  return !0;
}
let cr = [];
function tc() {
  var e = cr;
  cr = [], Mu(e);
}
function la(e) {
  if (cr.length === 0 && !cs) {
    var t = cr;
    queueMicrotask(() => {
      t === cr && tc();
    });
  }
  cr.push(e);
}
function od() {
  for (; cr.length > 0; )
    tc();
}
function nc(e) {
  var t = kt;
  if (t === null)
    return Rt.f |= Va, e;
  if ((t.f & _r) === 0 && (t.f & zr) === 0)
    throw e;
  Ga(e, t);
}
function Ga(e, t) {
  if (!(t !== null && (t.f & qn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Bo) !== 0) {
        if ((t.f & _r) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (a) {
          e = a;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const ld = -7169;
function en(e, t) {
  e.f = e.f & ld | t;
}
function dl(e) {
  (e.f & $n) !== 0 || e.deps === null ? en(e, un) : en(e, ua);
}
function ac(e) {
  if (e !== null)
    for (const t of e)
      (t.f & pn) === 0 || (t.f & pr) === 0 || (t.f ^= pr, ac(
        /** @type {Derived} */
        t.deps
      ));
}
function rc(e, t, a) {
  (e.f & dn) !== 0 ? t.add(e) : (e.f & ua) !== 0 && a.add(e), ac(e.deps), en(e, un);
}
let Cs = !1;
function id(e) {
  var t = Cs;
  try {
    return Cs = !1, [e(), Cs];
  } finally {
    Cs = t;
  }
}
function fl(e, t) {
  {
    const a = document.body;
    e.autofocus = !0, la(() => {
      document.activeElement === a && e.focus();
    });
  }
}
let Il = !1;
function cd() {
  Il || (Il = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Fs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function ud(e, t, a, r = !0) {
  r && a();
  for (var s of t)
    e.addEventListener(s, a);
  ws(() => {
    for (var o of t)
      e.removeEventListener(o, a);
  });
}
function xa(e) {
  var t = Rt, a = kt;
  ta(null), ya(null);
  try {
    return e();
  } finally {
    ta(t), ya(a);
  }
}
function dd(e, t, a, r = a) {
  e.addEventListener(t, () => xa(a));
  const s = (
    /** @type {any} */
    e[Fs]
  );
  s ? e[Fs] = () => {
    s(), r(!0);
  } : e[Fs] = () => r(!0), cd();
}
function sc(e) {
  let t = 0, a = mr(0), r;
  return () => {
    pl() && (n(a), vo(() => (t === 0 && (r = an(() => e(() => us(a)))), t += 1, () => {
      la(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, us(a));
      });
    })));
  };
}
var fd = Da | Fr;
function vd(e, t, a, r) {
  new hd(e, t, a, r);
}
class hd {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #g = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #_ = sc(() => (this.#d = mr(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        kt
      );
      l.b = this, l.f |= Bo, r(o);
    }, this.parent = /** @type {Effect} */
    kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Br(() => {
      this.#v();
    }, fd);
  }
  #m() {
    try {
      this.#o = Zn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    la(s), a && (this.#i = Zn(() => {
      a(
        this.#e,
        () => t,
        () => r
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #b(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        ad();
        return;
      }
      a = !0, r && qu(), this.#i !== null && hr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Ga(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Zn(() => t(this.#e)), la(() => {
      var a = this.#s = document.createDocumentFragment(), r = La();
      a.append(r), this.#o = this.#h(() => Zn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, hr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        xt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Zn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        _l(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Zn(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          xt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    rc(t, this.#f, this.#p);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #h(t) {
    var a = kt, r = Rt, s = wn;
    ya(this.#r), ta(this.#r), Cr(this.#r.ctx);
    try {
      return Za.ensure(), t();
    } catch (o) {
      return nc(o), null;
    } finally {
      ya(a), ta(r), Cr(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && hr(this.#a, () => {
      this.#a = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, a) {
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, la(() => {
      this.#u = !1, this.#d && Lr(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    xt?.is_fork ? (this.#o && xt.skip_effect(this.#o), this.#a && xt.skip_effect(this.#a), this.#i && xt.skip_effect(this.#i), xt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (On(this.#o), this.#o = null), this.#a && (On(this.#a), this.#a = null), this.#i && (On(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Zn(() => {
            var i = (
              /** @type {Effect} */
              kt
            );
            i.b = this, i.f |= Bo, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Ga(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    la(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Ga(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Ga(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function gd(e, t, a, r) {
  const s = fs;
  var o = e.filter((p) => !p.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    kt
  ), c = pd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & qn) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        Ga(x, i);
      }
      Xs();
    }
  }
  var h = oc();
  if (a.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(a.map((p) => /* @__PURE__ */ md(p))).then(d).catch((p) => Ga(p, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Xs();
  }) : v();
}
function pd() {
  var e = (
    /** @type {Effect} */
    kt
  ), t = Rt, a = wn, r = (
    /** @type {Batch} */
    xt
  );
  return function(o = !0) {
    ya(e), ta(t), Cr(a), o && (e.f & qn) === 0 && (r?.activate(), r?.apply());
  };
}
function Xs(e = !0) {
  ya(null), ta(null), Cr(null), e && xt?.deactivate();
}
function oc() {
  var e = (
    /** @type {Effect} */
    kt
  ), t = e.b, a = (
    /** @type {Batch} */
    xt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, e), () => {
    t?.update_pending_count(-1, a), a.decrement(r, e);
  };
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  var t = pn | dn;
  return kt !== null && (kt.f |= Fr), {
    ctx: wn,
    deps: null,
    effects: null,
    equals: Qi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      cn
    ),
    wv: 0,
    parent: kt,
    ac: null
  };
}
const rs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function md(e, t, a) {
  let r = (
    /** @type {Effect | null} */
    kt
  );
  r === null && zu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = mr(
    /** @type {V} */
    cn
  ), l = !Rt, i = /* @__PURE__ */ new Set();
  return Cd(() => {
    var c = (
      /** @type {Effect} */
      kt
    ), u = Wi();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (p) => {
        p !== ms && u.reject(p);
      }).finally(Xs);
    } catch (p) {
      u.reject(p), Xs();
    }
    var d = (
      /** @type {Batch} */
      xt
    );
    if (l) {
      if ((c.f & _r) !== 0)
        var h = oc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(rs);
      else
        for (const p of i.values())
          p.reject(rs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (p, x = void 0) => {
      h?.(), i.delete(u), x !== rs && (d.activate(), x ? (o.f |= Va, Lr(o, x)) : ((o.f & Va) !== 0 && (o.f ^= Va), Lr(o, p)), d.deactivate());
    };
    u.promise.then(v, (p) => v(null, p || "unknown"));
  }), ws(() => {
    for (const c of i)
      c.reject(rs);
  }), new Promise((c) => {
    function u(d) {
      function h() {
        d === s ? c(o) : u(s);
      }
      d.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function j(e) {
  const t = /* @__PURE__ */ fs(e);
  return Sc(t), t;
}
// @__NO_SIDE_EFFECTS__
function _s(e) {
  const t = /* @__PURE__ */ fs(e);
  return t.equals = $i, t;
}
function _d(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var a = 0; a < t.length; a += 1)
      On(
        /** @type {Effect} */
        t[a]
      );
  }
}
function vl(e) {
  var t, a = kt, r = e.parent;
  if (!Fa && r !== null && e.v !== cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (qn | Pn)) !== 0)
    return td(), e.v;
  ya(r);
  try {
    e.f &= ~pr, _d(e), t = Ac(e);
  } finally {
    ya(a);
  }
  return t;
}
function lc(e) {
  var t = vl(e);
  if (!e.equals(t) && (e.wv = Ec(), (!xt?.is_fork || e.deps === null) && (xt !== null ? (xt.capture(e, t, !0), Ko?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    en(e, un);
    return;
  }
  Fa || (ia !== null ? (pl() || xt?.is_fork) && ia.set(e, t) : dl(e));
}
function bd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && xa(() => {
        t.ac.abort(ms), t.ac = null;
      }), t.fn !== null && (t.teardown = Lt), vs(t, 0), ml(t));
}
function ic(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Or(t);
}
let wo = null, wr = null, xt = null, Ko = null, ia = null, Wo = null, cs = !1, yo = !1, Mr = null, Bs = null;
var Dl = 0;
let wd = 1;
class Za {
  id = wd++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
  /** @type {Batch | null} */
  #t = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #i = null;
  /**
   * The root effects that need to be flushed
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #g = [];
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #c = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #u = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #f = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #p = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    wr === null ? wo = wr = this : (wr.#t = this, this.#n = wr), wr = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#p.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        en(s, dn), a(s);
      for (s of r.m)
        en(s, ua), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Dl++ > 1e3 && (this.#h(), xd());
    for (const c of this.#c)
      this.#u.delete(c), en(c, dn), this.schedule(c);
    for (const c of this.#u)
      en(c, ua), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Mr = [], r = [], s = Bs = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw dc(c), this.#_() || this.discard(), u;
      }
    if (xt = null, s.length > 0) {
      var o = Za.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Mr = null, Bs = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        uc(c, u);
      s.length > 0 && /** @type {unknown} */
      xt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Ko = this, Fl(r), Fl(a), Ko = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      xt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, a, r) {
    t.f ^= un;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (ea | Ia)) !== 0, i = l && (o & un) !== 0, c = i || (o & Pn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= un : (o & zr) !== 0 ? a.push(s) : ys(s) && ((o & Qn) !== 0 && this.#u.add(s), Or(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var d = s.next;
        if (d !== null) {
          s = d;
          break;
        }
        s = s.parent;
      }
    }
  }
  #b() {
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & pn) !== 0 && (r.f & (dn | ua)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & pn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ar | Qn) && !this.async_deriveds.has(l) && (this.#u.delete(l), en(l, dn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), xt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      rc(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Va) === 0 && (this.current.set(t, [a, r]), ia?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    xt = this;
  }
  deactivate() {
    xt = null, ia = null;
  }
  flush() {
    try {
      yo = !0, xt = this, this.#m();
    } finally {
      Dl = 0, Wo = null, Mr = null, Bs = null, yo = !1, xt = null, ia = null, vr.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(rs);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let h = wo; h !== null; h = h.#t) {
      var t = h.id < this.id, a = [];
      for (const [v, [p, x]] of this.current) {
        if (h.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (t && p !== r)
            h.current.set(v, [p, x]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, p] of this.async_deriveds) {
          const x = h.async_deriveds.get(v);
          x && p.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && h.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#p)
              h.unskip_effect(v, (p) => {
                (p.f & (Qn | Ar)) !== 0 ? h.schedule(p) : h.#v([p]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            cc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, p]) => {
            const x = this.current.get(v);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (qn | Pn | Ws)) === 0 && hl(v, u, i) && ((v.f & (Ar | Qn)) !== 0 ? (en(v, dn), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var d of h.#s)
              h.#y(d, [], []);
            h.#s = [];
          }
          h.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#o += 1, t) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#o -= 1, t) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, la(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= Wi()).promise;
  }
  static ensure() {
    if (xt === null) {
      const t = xt = new Za();
      !yo && !cs && la(() => {
        t.#e || t.flush();
      });
    }
    return xt;
  }
  apply() {
    {
      ia = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Wo = t, t.b?.is_pending && (t.f & (zr | fo | Gi)) !== 0 && (t.f & _r) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Mr !== null && a === kt && (Rt === null || (Rt.f & pn) === 0))
        return;
      if ((r & (Ia | ea)) !== 0) {
        if ((r & un) === 0)
          return;
        a.f ^= un;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? wo = a : t.#t = a, a === null ? wr = t : a.#n = t, this.linked = !1;
    }
  }
}
function yd(e) {
  var t = cs;
  cs = !0;
  try {
    for (var a; ; ) {
      if (od(), xt === null)
        return (
          /** @type {T} */
          a
        );
      xt.flush();
    }
  } finally {
    cs = t;
  }
}
function xd() {
  try {
    Iu();
  } catch (e) {
    Ga(e, Wo);
  }
}
let Ta = null;
function Fl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = e[a++];
      if ((r.f & (qn | Pn)) === 0 && ys(r) && (Ta = /* @__PURE__ */ new Set(), Or(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && yc(r), Ta?.size > 0)) {
        vr.clear();
        for (const s of Ta) {
          if ((s.f & (qn | Pn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Ta.has(l) && (Ta.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (qn | Pn)) === 0 && Or(c);
          }
        }
        Ta.clear();
      }
    }
    Ta = null;
  }
}
function cc(e, t, a, r) {
  if (!a.has(e) && (a.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & pn) !== 0 ? cc(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Ar | Qn)) !== 0 && (o & dn) === 0 && hl(s, t, r) && (en(s, dn), gl(
        /** @type {Effect} */
        s
      ));
    }
}
function hl(e, t, a) {
  const r = a.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ks.call(t, s))
        return !0;
      if ((s.f & pn) !== 0 && hl(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(e, !1), !1;
}
function gl(e) {
  xt.schedule(e);
}
function uc(e, t) {
  if (!((e.f & ea) !== 0 && (e.f & un) !== 0)) {
    (e.f & dn) !== 0 ? t.d.push(e) : (e.f & ua) !== 0 && t.m.push(e), en(e, un);
    for (var a = e.first; a !== null; )
      uc(a, t), a = a.next;
  }
}
function dc(e) {
  en(e, un);
  for (var t = e.first; t !== null; )
    dc(t), t = t.next;
}
let Vs = /* @__PURE__ */ new Set();
const vr = /* @__PURE__ */ new Map();
let fc = !1;
function mr(e, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Qi,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const a = mr(e);
  return Sc(a), a;
}
// @__NO_SIDE_EFFECTS__
function kd(e, t = !1, a = !0) {
  const r = mr(e);
  return t || (r.equals = $i), r;
}
function w(e, t, a = !1) {
  Rt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ca || (Rt.f & Ws) !== 0) && ec() && (Rt.f & (pn | Qn | Ar | Ws)) !== 0 && (wa === null || !wa.has(e)) && Bu();
  let r = a ? Tt(t) : t;
  return Lr(e, r, Bs);
}
function Lr(e, t, a = null) {
  if (!e.equals(t)) {
    vr.set(e, Fa ? t : e.v);
    var r = Za.ensure();
    if (r.capture(e, t), (e.f & pn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & dn) !== 0 && vl(s), ia === null && dl(s);
    }
    e.wv = Ec(), hc(e, dn, a), kt !== null && (kt.f & un) !== 0 && (kt.f & (ea | Ia)) === 0 && (Xn === null ? Nd([e]) : Xn.push(e)), !r.is_fork && Vs.size > 0 && !fc && Sd();
  }
  return t;
}
function Sd() {
  fc = !1;
  for (const e of Vs) {
    (e.f & un) !== 0 && en(e, ua);
    let t;
    try {
      t = ys(e);
    } catch {
      t = !0;
    }
    t && Or(e);
  }
  Vs.clear();
}
function vc(e, t = 1) {
  var a = n(e), r = t === 1 ? a++ : a--;
  return w(e, a), r;
}
function us(e) {
  w(e, e.v + 1);
}
function hc(e, t, a) {
  var r = e.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & dn) === 0;
      if (c && en(l, t), (i & Ws) !== 0)
        Vs.add(
          /** @type {Effect} */
          l
        );
      else if ((i & pn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ia?.delete(u), (i & pr) === 0 && (i & $n && (kt === null || (kt.f & Gs) === 0) && (l.f |= pr), hc(u, ua, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Qn) !== 0 && Ta !== null && Ta.add(d), a !== null ? a.push(d) : gl(d);
      }
    }
}
function Tt(e) {
  if (typeof e != "object" || e === null || fr in e)
    return e;
  const t = cl(e);
  if (t !== Ki && t !== ku)
    return e;
  var a = /* @__PURE__ */ new Map(), r = co(e), s = /* @__PURE__ */ $(0), o = gr, l = (i) => {
    if (gr === o)
      return i();
    var c = Rt, u = gr;
    ta(null), ql(o);
    var d = i();
    return ta(c), ql(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Fu();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ $(u.value);
          return a.set(c, h), h;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ $(cn));
            a.set(c, d), us(s);
          }
        } else
          w(u, cn), us(s);
        return !0;
      },
      get(i, c, u) {
        if (c === fr)
          return e;
        var d = a.get(c), h = c in i;
        if (d === void 0 && (!h || Tr(i, c)?.writable) && (d = l(() => {
          var p = Tt(h ? i[c] : cn), x = /* @__PURE__ */ $(p);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var v = n(d);
          return v === cn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var h = a.get(c), v = h?.v;
          if (h !== void 0 && v !== cn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === fr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== cn || Reflect.has(i, c);
        if (u !== void 0 || kt !== null && (!d || Tr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Tt(i[c]) : cn, p = /* @__PURE__ */ $(v);
            return p;
          }), a.set(c, u));
          var h = n(u);
          if (h === cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = a.get(c), v = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          h.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? w(x, cn) : p in i && (x = l(() => /* @__PURE__ */ $(cn)), a.set(p + "", x));
          }
        if (h === void 0)
          (!v || Tr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ $(void 0)), w(h, Tt(u)), a.set(c, h));
        else {
          v = h.v !== cn;
          var _ = l(() => Tt(u));
          w(h, _);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && w(k, S + 1);
          }
          us(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = a.get(h);
          return v === void 0 || v.v !== cn;
        });
        for (var [u, d] of a)
          d.v !== cn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        ju();
      }
    }
  );
}
function jl(e) {
  try {
    if (e !== null && typeof e == "object" && fr in e)
      return e[fr];
  } catch {
  }
  return e;
}
function Md(e, t) {
  return Object.is(jl(e), jl(t));
}
var nn, gc, pc, mc;
function Ed() {
  if (nn === void 0) {
    nn = window, gc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, a = Text.prototype;
    pc = Tr(t, "firstChild").get, mc = Tr(t, "nextSibling").get, Ol(e) && (e[Ho] = void 0, e[Xi] = null, e[Yo] = void 0, e.__e = void 0), Ol(a) && (a[Uo] = void 0);
  }
}
function La(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Aa(e) {
  return (
    /** @type {TemplateNode | null} */
    pc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function bs(e) {
  return (
    /** @type {TemplateNode | null} */
    mc.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ Aa(e);
}
function Ke(e, t = !1) {
  {
    var a = /* @__PURE__ */ Aa(e);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ bs(a) : a;
  }
}
function g(e, t = 1, a = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ bs(r);
  return r;
}
function Td(e) {
  e.textContent = "";
}
function _c() {
  return !1;
}
function Ad(e, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(e, { is: a }) : document.createElement(e)
  );
}
function Rd(e) {
  kt === null && (Rt === null && Nu(), Ou()), Fa && Lu();
}
function Pd(e, t) {
  var a = t.last;
  a === null ? t.last = t.first = e : (a.next = e, e.prev = a, t.last = e);
}
function ja(e, t) {
  var a = kt;
  a !== null && (a.f & Pn) !== 0 && (e |= Pn);
  var r = {
    ctx: wn,
    deps: null,
    nodes: null,
    f: e | dn | $n,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  xt?.register_created_effect(r);
  var s = r;
  if ((e & zr) !== 0)
    Mr !== null ? Mr.push(r) : Za.ensure().schedule(r);
  else if (t !== null) {
    try {
      Or(r);
    } catch (l) {
      throw On(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fr) === 0 && (s = s.first, (e & Qn) !== 0 && (e & Da) !== 0 && s !== null && (s.f |= Da));
  }
  if (s !== null && (s.parent = a, a !== null && Pd(s, a), Rt !== null && (Rt.f & pn) !== 0 && (e & Ia) === 0)) {
    var o = (
      /** @type {Derived} */
      Rt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function pl() {
  return Rt !== null && !ca;
}
function ws(e) {
  const t = ja(fo, null);
  return en(t, un), t.teardown = e, t;
}
function Pt(e) {
  Rd();
  var t = (
    /** @type {Effect} */
    kt.f
  ), a = !Rt && (t & ea) !== 0 && wn !== null && !wn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      wn
    );
    (r.e ??= []).push(e);
  } else
    return bc(e);
}
function bc(e) {
  return ja(zr | Tu, e);
}
function zd(e) {
  Za.ensure();
  const t = ja(Ia | Fr, e);
  return (a = {}) => new Promise((r) => {
    a.outro ? hr(t, () => {
      On(t), r(void 0);
    }) : (On(t), r(void 0));
  });
}
function jr(e) {
  return ja(zr, e);
}
function Cd(e) {
  return ja(Ar | Fr, e);
}
function vo(e, t = 0) {
  return ja(fo | t, e);
}
function I(e, t = [], a = [], r = []) {
  gd(r, t, a, (s) => {
    ja(fo, () => {
      e(...s.map(n));
    });
  });
}
function Br(e, t = 0) {
  var a = ja(Qn | t, e);
  return a;
}
function Zn(e) {
  return ja(ea | Fr, e);
}
function wc(e) {
  var t = e.teardown;
  if (t !== null) {
    const a = Fa, r = Rt;
    Bl(!0), ta(null);
    try {
      t.call(null);
    } finally {
      Bl(a), ta(r);
    }
  }
}
function ml(e, t = !1) {
  var a = e.first;
  for (e.first = e.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && xa(() => {
      s.abort(ms);
    });
    var r = a.next;
    (a.f & Ia) !== 0 ? a.parent = null : On(a, t), a = r;
  }
}
function Ld(e) {
  for (var t = e.first; t !== null; ) {
    var a = t.next;
    (t.f & ea) === 0 && On(t), t = a;
  }
}
function On(e, t = !0) {
  var a = !1;
  (t || (e.f & Eu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Od(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), a = !0), e.f |= qo, ml(e, t && !a), vs(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  wc(e), e.f ^= qo, e.f |= qn;
  var s = e.parent;
  s !== null && s.first !== null && yc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Od(e, t) {
  for (; e !== null; ) {
    var a = e === t ? null : /* @__PURE__ */ bs(e);
    e.remove(), e = a;
  }
}
function yc(e) {
  var t = e.parent, a = e.prev, r = e.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = a));
}
function hr(e, t, a = !0) {
  var r = [];
  xc(e, r, !0);
  var s = () => {
    a && On(e), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function xc(e, t, a) {
  if ((e.f & Pn) === 0) {
    e.f ^= Pn;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ia) === 0) {
        var l = (s.f & Da) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & ea) !== 0 && (e.f & Qn) !== 0;
        xc(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Zs(e) {
  kc(e, !0);
}
function kc(e, t) {
  if ((e.f & Pn) !== 0) {
    e.f ^= Pn, (e.f & un) === 0 && (en(e, dn), Za.ensure().schedule(e));
    for (var a = e.first; a !== null; ) {
      var r = a.next, s = (a.f & Da) !== 0 || (a.f & ea) !== 0;
      kc(a, s ? t : !1), a = r;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function _l(e, t) {
  if (e.nodes)
    for (var a = e.nodes.start, r = e.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ bs(a);
      t.append(a), a = s;
    }
}
let qs = !1, Fa = !1;
function Bl(e) {
  Fa = e;
}
let Rt = null, ca = !1;
function ta(e) {
  Rt = e;
}
let kt = null;
function ya(e) {
  kt = e;
}
let wa = null;
function Sc(e) {
  Rt !== null && (wa ??= /* @__PURE__ */ new Set()).add(e);
}
let Ln = null, jn = 0, Xn = null;
function Nd(e) {
  Xn = e;
}
let Mc = 1, ur = 0, gr = ur;
function ql(e) {
  gr = e;
}
function Ec() {
  return ++Mc;
}
function ys(e) {
  var t = e.f;
  if ((t & dn) !== 0)
    return !0;
  if (t & pn && (e.f &= ~pr), (t & ua) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      e.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ys(
        /** @type {Derived} */
        o
      ) && lc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & $n) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ia === null && en(e, un);
  }
  return !1;
}
function Tc(e, t, a = !0) {
  var r = e.reactions;
  if (r !== null && !(wa !== null && wa.has(e)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & pn) !== 0 ? Tc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? en(o, dn) : (o.f & un) !== 0 && en(o, ua), gl(
        /** @type {Effect} */
        o
      ));
    }
}
function Ac(e) {
  var t = Ln, a = jn, r = Xn, s = Rt, o = wa, l = wn, i = ca, c = gr, u = e.f;
  Ln = /** @type {null | Value[]} */
  null, jn = 0, Xn = null, Rt = (u & (ea | Ia)) === 0 ? e : null, wa = null, Cr(e.ctx), ca = !1, gr = ++ur, e.ac !== null && (xa(() => {
    e.ac.abort(ms);
  }), e.ac = null);
  try {
    e.f |= Gs;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= _r;
    var v = e.deps, p = xt?.is_fork;
    if (Ln !== null) {
      var x;
      if (p || vs(e, jn), v !== null && jn > 0)
        for (v.length = jn + Ln.length, x = 0; x < Ln.length; x++)
          v[jn + x] = Ln[x];
      else
        e.deps = v = Ln;
      if (pl() && (e.f & $n) !== 0)
        for (x = jn; x < v.length; x++)
          (v[x].reactions ??= []).push(e);
    } else !p && v !== null && jn < v.length && (vs(e, jn), v.length = jn);
    if (ec() && Xn !== null && !ca && v !== null && (e.f & (pn | ua | dn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Xn.length; x++)
        Tc(
          Xn[x],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (ur++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = ur;
      if (t !== null)
        for (const _ of t)
          _.rv = ur;
      Xn !== null && (r === null ? r = Xn : r.push(.../** @type {Source[]} */
      Xn));
    }
    return (e.f & Va) !== 0 && (e.f ^= Va), h;
  } catch (_) {
    return nc(_);
  } finally {
    e.f ^= Gs, Ln = t, jn = a, Xn = r, Rt = s, wa = o, Cr(l), ca = i, gr = c;
  }
}
function Id(e, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = wu.call(a, e);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & pn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ln === null || !Ks.call(Ln, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & $n) !== 0 && (o.f ^= $n, o.f &= ~pr), o.v !== cn && dl(o), o.ac !== null && xa(() => {
      o.ac.abort(ms), o.ac = null, en(o, dn);
    }), bd(o), vs(o, 0);
  }
}
function vs(e, t) {
  var a = e.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Id(e, a[r]);
}
function Or(e) {
  var t = e.f;
  if ((t & qn) === 0) {
    en(e, un);
    var a = kt, r = qs;
    kt = e, qs = (t & (ea | Ia)) === 0;
    try {
      (t & (Qn | Gi)) !== 0 ? Ld(e) : ml(e), wc(e);
      var s = Ac(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Mc;
      var o;
    } finally {
      qs = r, kt = a;
    }
  }
}
async function Ja() {
  await Promise.resolve(), yd();
}
function n(e) {
  var t = e.f, a = (t & pn) !== 0;
  if (Rt !== null && !ca) {
    var r = kt !== null && (kt.f & qn) !== 0;
    if (!r && (wa === null || !wa.has(e))) {
      var s = Rt.deps;
      if ((Rt.f & Gs) !== 0)
        e.rv < ur && (e.rv = ur, Ln === null && s !== null && s[jn] === e ? jn++ : Ln === null ? Ln = [e] : Ln.push(e));
      else {
        Rt.deps ??= [], Ks.call(Rt.deps, e) || Rt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Rt] : Ks.call(o, Rt) || o.push(Rt);
      }
    }
  }
  if (Fa && vr.has(e))
    return vr.get(e);
  if (a) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Fa) {
      var i = l.v;
      return ((l.f & un) === 0 && l.reactions !== null || Pc(l)) && (i = vl(l)), vr.set(l, i), i;
    }
    var c = (l.f & $n) === 0 && !ca && Rt !== null && (qs || (Rt.f & $n) !== 0), u = (l.f & _r) === 0;
    ys(l) && (c && (l.f |= $n), lc(l)), c && !u && (ic(l), Rc(l));
  }
  if (ia?.has(e))
    return ia.get(e);
  if ((e.f & Va) !== 0)
    throw e.v;
  return e.v;
}
function Rc(e) {
  if (e.f |= $n, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & pn) !== 0 && (t.f & $n) === 0 && (ic(
        /** @type {Derived} */
        t
      ), Rc(
        /** @type {Derived} */
        t
      ));
}
function Pc(e) {
  if (e.v === cn) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (vr.has(t) || (t.f & pn) !== 0 && Pc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function an(e) {
  var t = ca;
  try {
    return ca = !0, e();
  } finally {
    ca = t;
  }
}
const Dd = ["touchstart", "touchmove"];
function Fd(e) {
  return Dd.includes(e);
}
const ss = Symbol("events"), zc = /* @__PURE__ */ new Set(), Go = /* @__PURE__ */ new Set();
function Cc(e, t, a, r = {}) {
  function s(o) {
    if (r.capture || Xo.call(t, o), !o.cancelBubble)
      return xa(() => a?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? la(() => {
    t.addEventListener(e, s, r);
  }) : t.addEventListener(e, s, r), s;
}
function jd(e, t, a, r = {}) {
  var s = Cc(t, e, a, r);
  return () => {
    e.removeEventListener(t, s, r);
  };
}
function At(e, t, a, r, s) {
  var o = { capture: r, passive: s }, l = Cc(e, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ws(() => {
    t.removeEventListener(e, l, o);
  });
}
function X(e, t, a) {
  (t[ss] ??= {})[e] = a;
}
function zt(e) {
  for (var t = 0; t < e.length; t++)
    zc.add(e[t]);
  for (var a of Go)
    a(e);
}
let Hl = null;
function Xo(e) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Hl = e;
  var l = 0, i = Hl === e && e[ss];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ss] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    yu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Rt, h = kt;
    ta(null), ya(null);
    try {
      for (var v, p = []; o !== null && o !== t; ) {
        try {
          var x = o[ss]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && x.call(o, e);
        } catch (_) {
          v ? p.push(_) : v = _;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let _ of p)
          queueMicrotask(() => {
            throw _;
          });
        throw v;
      }
    } finally {
      e[ss] = t, delete e.currentTarget, ta(d), ya(h);
    }
  }
}
const Bd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function qd(e) {
  return (
    /** @type {string} */
    Bd?.createHTML(e) ?? e
  );
}
function Lc(e) {
  var t = Ad("template");
  return t.innerHTML = qd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Nr(e, t) {
  var a = (
    /** @type {Effect} */
    kt
  );
  a.nodes === null && (a.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var a = (t & Ji) !== 0, r = (t & $u) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Lc(o ? e : "<!>" + e), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Aa(s)));
    var l = (
      /** @type {TemplateNode} */
      r || gc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Nr(i, c);
    } else
      Nr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Hd(e, t, a = "svg") {
  var r = !e.startsWith("<!>"), s = (t & Ji) !== 0, o = `<${a}>${r ? e : "<!>" + e}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Lc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Aa(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Aa(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Aa(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Aa(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Nr(d, h);
    } else
      Nr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Nn(e, t) {
  return /* @__PURE__ */ Hd(e, t, "svg");
}
function tn(e = "") {
  {
    var t = La(e + "");
    return Nr(t, t), t;
  }
}
function Bn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), a = La();
  return e.append(t, a), Nr(t, a), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Vo = !0;
function N(e, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (e[Uo] ??= e.nodeValue) && (e[Uo] = a, e.nodeValue = `${a}`);
}
function Yd(e, t) {
  return Ud(e, t);
}
const Ls = /* @__PURE__ */ new Map();
function Ud(e, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Ed();
  var c = void 0, u = zd(() => {
    var d = a ?? t.appendChild(La());
    vd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        St({});
        var x = (
          /** @type {ComponentContext} */
          wn
        );
        o && (x.c = o), s && (r.$$events = s), Vo = l, c = e(p, r) || {}, Vo = !0, Mt();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (p) => {
      for (var x = 0; x < p.length; x++) {
        var _ = p[x];
        if (!h.has(_)) {
          h.add(_);
          var m = Fd(_);
          for (const T of [t, document]) {
            var k = Ls.get(T);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Ls.set(T, k));
            var S = k.get(_);
            S === void 0 ? (T.addEventListener(_, Xo, { passive: m }), k.set(_, 1)) : k.set(_, S + 1);
          }
        }
      }
    };
    return v(uo(zc)), Go.add(v), () => {
      for (var p of h)
        for (const m of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Ls.get(m)
          ), _ = (
            /** @type {number} */
            x.get(p)
          );
          --_ == 0 ? (m.removeEventListener(p, Xo), x.delete(p), x.size === 0 && Ls.delete(m)) : x.set(p, _);
        }
      Go.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Kd.set(c, u), c;
}
let Kd = /* @__PURE__ */ new WeakMap();
class ho {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(a);
      if (r)
        Zs(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Zs(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (On(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            _l(l, u), u.append(La()), this.#t.set(o, { effect: l, fragment: u });
          } else
            On(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), hr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (On(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      xt
    ), s = _c();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = La();
        o.append(l), this.#t.set(t, {
          effect: Zn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Zn(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function J(e, t, a = !1) {
  var r = new ho(e), s = a ? Da : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Br(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Wd = Symbol("NaN");
function Js(e, t, a) {
  var r = new ho(e);
  Br(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Wd), r.ensure(s, a);
  });
}
function oa(e, t) {
  return t;
}
function Gd(e, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let h = t[i];
    hr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Zo(e, uo(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Td(d), d.append(u), e.items.clear();
    }
    Zo(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Zo(e, t, a = !0) {
  var r;
  if (e.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= ba;
      const l = document.createDocumentFragment();
      _l(o, l);
    } else
      On(t[s], a);
  }
}
var Yl;
function ht(e, t, a, r, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Zi) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(La());
  }
  var d = null, h = /* @__PURE__ */ _s(() => {
    var T = a();
    return (
      /** @type {V[]} */
      co(T) ? T : T == null ? [] : uo(T)
    );
  }), v, p = /* @__PURE__ */ new Map(), x = !0;
  function _(T) {
    (S.effect.f & qn) === 0 && (S.pending.delete(T), S.fallback = d, Xd(S, v, l, t, r), d !== null && (v.length === 0 ? (d.f & ba) === 0 ? Zs(d) : (d.f ^= ba, os(d, null, l)) : hr(d, () => {
      d = null;
    })));
  }
  function m(T) {
    S.pending.delete(T);
  }
  var k = Br(() => {
    v = /** @type {V[]} */
    n(h);
    for (var T = v.length, A = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      xt
    ), C = _c(), U = 0; U < T; U += 1) {
      var q = v[U], D = r(q, U), R = x ? null : i.get(D);
      R ? (R.v && Lr(R.v, q), R.i && Lr(R.i, U), C && L.unskip_effect(R.e)) : (R = Vd(
        i,
        x ? l : Yl ??= La(),
        q,
        D,
        U,
        s,
        t,
        a
      ), x || (R.e.f |= ba), i.set(D, R)), A.add(D);
    }
    if (T === 0 && o && !d && (x ? d = Zn(() => o(l)) : (d = Zn(() => o(Yl ??= La())), d.f |= ba)), T > A.size && Cu(), !x)
      if (p.set(L, A), C) {
        for (const [F, z] of i)
          A.has(F) || L.skip_effect(z.e);
        L.oncommit(_), L.ondiscard(m);
      } else
        _(L);
    n(h);
  }), S = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function es(e) {
  for (; e !== null && (e.f & ea) === 0; )
    e = e.next;
  return e;
}
function Xd(e, t, a, r, s) {
  var o = (r & Uu) !== 0, l = t.length, i = e.items, c = es(e.effect.first), u, d = null, h, v = [], p = [], x, _, m, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], _ = s(x, k), m = /** @type {EachItem} */
      i.get(_).e, (m.f & ba) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], _ = s(x, k), m = /** @type {EachItem} */
    i.get(_).e, e.outrogroups !== null)
      for (const R of e.outrogroups)
        R.pending.delete(m), R.done.delete(m);
    if ((m.f & Pn) !== 0 && (Zs(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ba) !== 0)
      if (m.f ^= ba, m === c)
        os(m, null, a);
      else {
        var S = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Ua(e, d, m), Ua(e, m, S), os(m, S, a), d = m, v = [], p = [], c = es(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < p.length) {
          var T = p[0], A;
          d = T.prev;
          var L = v[0], C = v[v.length - 1];
          for (A = 0; A < v.length; A += 1)
            os(v[A], T, a);
          for (A = 0; A < p.length; A += 1)
            u.delete(p[A]);
          Ua(e, L.prev, C.next), Ua(e, d, L), Ua(e, C, T), c = T, d = C, k -= 1, v = [], p = [];
        } else
          u.delete(m), os(m, c, a), Ua(e, m.prev, m.next), Ua(e, m, d === null ? e.effect.first : d.next), Ua(e, d, m), d = m;
        continue;
      }
      for (v = [], p = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = es(c.next);
      if (c === null)
        continue;
    }
    (m.f & ba) === 0 && v.push(m), d = m, c = es(m.next);
  }
  if (e.outrogroups !== null) {
    for (const R of e.outrogroups)
      R.pending.size === 0 && (Zo(e, uo(R.done)), e.outrogroups?.delete(R));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var U = [];
    if (u !== void 0)
      for (m of u)
        (m.f & Pn) === 0 && U.push(m);
    for (; c !== null; )
      (c.f & Pn) === 0 && c !== e.fallback && U.push(c), c = es(c.next);
    var q = U.length;
    if (q > 0) {
      var D = (r & Zi) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < q; k += 1)
          U[k].nodes?.a?.measure();
        for (k = 0; k < q; k += 1)
          U[k].nodes?.a?.fix();
      }
      Gd(e, U, D);
    }
  }
  o && la(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function Vd(e, t, a, r, s, o, l, i) {
  var c = (l & Hu) !== 0 ? (l & Ku) === 0 ? /* @__PURE__ */ kd(a, !1, !1) : mr(a) : null, u = (l & Yu) !== 0 ? mr(s) : null;
  return {
    v: c,
    i: u,
    e: Zn(() => (o(t, c ?? a, u ?? s, i), () => {
      e.delete(r);
    }))
  };
}
function os(e, t, a) {
  if (e.nodes)
    for (var r = e.nodes.start, s = e.nodes.end, o = t && (t.f & ba) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ bs(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Ua(e, t, a) {
  t === null ? e.effect.first = a : t.next = a, a === null ? e.effect.last = t : a.prev = t;
}
function xs(e, t, ...a) {
  var r = new ho(e);
  Br(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Da);
}
function Zd(e, t, a) {
  var r = new ho(e);
  Br(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Da);
}
const Jd = () => performance.now(), Ra = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Jd(),
  tasks: /* @__PURE__ */ new Set()
};
function Oc() {
  const e = Ra.now();
  Ra.tasks.forEach((t) => {
    t.c(e) || (Ra.tasks.delete(t), t.f());
  }), Ra.tasks.size !== 0 && Ra.tick(Oc);
}
function Qd(e) {
  let t;
  return Ra.tasks.size === 0 && Ra.tick(Oc), {
    promise: new Promise((a) => {
      Ra.tasks.add(t = { c: e, f: a });
    }),
    abort() {
      Ra.tasks.delete(t);
    }
  };
}
function Os(e, t) {
  xa(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function $d(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ul(e) {
  const t = {}, a = e.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = $d(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ef = (e) => e;
function tf(e, t, a) {
  var r = (
    /** @type {Effect} */
    kt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = Qs(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: h } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = h;
          var p = e.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var x = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            v.transform = v.transform ? `${v.transform} ${x}` : x;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function da(e, t, a, r) {
  var s = (e & Zu) !== 0, o = (e & Ju) !== 0, l = s && o, i = (e & Qu) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, h = t.style.overflow, v, p;
  function x() {
    return xa(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || v?.abort(), v = Qs(
        t,
        x(),
        p,
        1,
        () => {
          Os(t, "introstart");
        },
        () => {
          Os(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = h;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      t.inert = !0, p = Qs(
        t,
        x(),
        v,
        0,
        () => {
          Os(t, "outrostart");
        },
        () => {
          Os(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      v?.abort(), p?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    kt
  );
  if ((m.nodes.t ??= []).push(_), s && Vo) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & Da) !== 0; )
        for (; (S = S.parent) && (S.f & Qn) === 0; )
          ;
      k = !S || (S.f & _r) !== 0;
    }
    k && jr(() => {
      an(() => _.in());
    });
  }
}
function Qs(e, t, a, r, s, o) {
  var l = r === 1;
  if (Su(t)) {
    var i, c = !1;
    return la(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Qs(e, k, a, r, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Lt,
      deactivate: Lt,
      reset: Lt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: h, easing: v = ef } = t;
  var p = [];
  if (l && a === void 0 && (h && h(0, 1), d)) {
    var x = Ul(d(0, 1));
    p.push(x, x);
  }
  var _ = () => 1 - r, m = e.animate(p, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, T = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), A = [];
    if (T > 0) {
      var L = !1;
      if (d)
        for (var C = Math.ceil(T / 16.666666666666668), U = 0; U <= C; U += 1) {
          var q = k + S * v(U / C), D = Ul(d(q, 1 - q));
          A.push(D), L ||= D.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), _ = () => {
        var R = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return k + S * v(R / T);
      }, h && Qd(() => {
        if (m.playState !== "running") return !1;
        var R = _();
        return h(R, 1 - R), !0;
      });
    }
    m = e.animate(A, { duration: T, fill: "forwards" }), m.onfinish = () => {
      _ = () => r, h?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Lt);
    },
    deactivate: () => {
      o = Lt;
    },
    reset: () => {
      r === 0 && h?.(1, 0);
    },
    t: () => _()
  };
}
function sn(e, t, a) {
  jr(() => {
    var r = an(() => t(e, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Nc(e) {
  var t, a, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (a = Nc(e[t])) && (r && (r += " "), r += a);
  } else for (a in e) e[a] && (r && (r += " "), r += a);
  return r;
}
function nf() {
  for (var e, t, a = 0, r = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (t = Nc(e)) && (r && (r += " "), r += t);
  return r;
}
function go(e) {
  return typeof e == "object" ? nf(e) : e ?? "";
}
const Kl = [...` 	
\r\f \v\uFEFF`];
function af(e, t, a) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Kl.includes(r[l - 1])) && (i === r.length || Kl.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Wl(e, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function rf(e, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Wl(r)), s && (a += Wl(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(e);
}
function Fe(e, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    e[Ho]
  );
  if (l !== a || l === void 0) {
    var i = af(a, r, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Ho] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function xo(e, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, r));
  }
}
function Dt(e, t, a, r) {
  var s = (
    /** @type {any} */
    e[Yo]
  );
  if (s !== t) {
    var o = rf(t, r);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Yo] = t;
  } else r && (Array.isArray(r) ? (xo(e, a?.[0], r[0]), xo(e, a?.[1], r[1], "important")) : xo(e, a, r));
  return r;
}
function ls(e, t, a = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!co(t))
      return nd();
    for (var r of e.options)
      r.selected = t.includes(Gl(r));
    return;
  }
  for (r of e.options) {
    var s = Gl(r);
    if (Md(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (e.selectedIndex = -1);
}
function Ns(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ls(e, e.__value);
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), ws(() => {
    t.disconnect();
  });
}
function Gl(e) {
  return "__value" in e ? e.__value : e.value;
}
const sf = Symbol("is custom element"), of = Symbol("is html"), lf = Pu ? "progress" : "PROGRESS";
function Pa(e, t) {
  var a = bl(e);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== lf) || (e.value = t ?? "");
}
function cf(e, t) {
  var a = bl(e);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ce(e, t, a, r) {
  var s = bl(e);
  s[t] !== (s[t] = a) && (t === "loading" && (e[Ru] = a), a == null ? e.removeAttribute(t) : typeof a != "string" && uf(e).includes(t) ? e[t] = a : e.setAttribute(t, a));
}
function bl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Xi] ??= {
      [sf]: e.nodeName.includes("-"),
      [of]: e.namespaceURI === ed
    }
  );
}
var Xl = /* @__PURE__ */ new Map();
function uf(e) {
  var t = e.getAttribute("is") || e.nodeName, a = Xl.get(t);
  if (a) return a;
  Xl.set(t, a = []);
  for (var r, s = e, o = Element.prototype; o !== s; ) {
    r = xu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = cl(s);
  }
  return a;
}
function hs(e, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  dd(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = ko(e) ? So(o) : o, a(o), xt !== null && r.add(xt), await Ja(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var u = e.value.length;
        l === i && i === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  an(t) == null && e.value && (a(ko(e) ? So(e.value) : e.value), xt !== null && r.add(xt)), vo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        xt
      );
      if (r.has(o))
        return;
    }
    ko(e) && s === So(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ko(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function So(e) {
  return e === "" ? null : +e;
}
class wl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          wl.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var df = /* @__PURE__ */ new wl({
  box: "border-box"
});
function Qa(e, t, a) {
  var r = df.observe(e, () => a(e[t]));
  jr(() => (an(() => a(e[t])), r));
}
function Mo(e, t) {
  return e === t || e?.[fr] === t;
}
function Mn(e = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    wn.r
  ), o = (
    /** @type {Effect} */
    kt
  );
  return jr(() => {
    var l, i;
    return vo(() => {
      l = i, i = [], an(() => {
        Mo(a(...i), e) || (t(e, ...i), l && Mo(a(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & qo; )
        c = c.parent;
      const u = () => {
        i && Mo(a(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function ff(e, t, a = t) {
  var r = e === "x", s = () => xa(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  vo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), jr(s), ws(() => {
    removeEventListener("scroll", s);
  });
}
function Ic(e, t) {
  ud(window, ["resize"], () => xa(() => t(window[e])));
}
function ee(e, t, a, r) {
  var s = !0, o = (a & Xu) !== 0, l = (a & Vu) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ fs(
    /** @type {() => V} */
    r
  ), n(u)) : (c && (c = !1, i = l ? an(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let h;
  if (o) {
    var v = fr in e || Au in e;
    h = Tr(e, t)?.set ?? (v && t in e ? (A) => e[t] = A : void 0);
  }
  var p, x = !1;
  o ? [p, x] = id(() => (
    /** @type {V} */
    e[t]
  )) : p = /** @type {V} */
  e[t], p === void 0 && r !== void 0 && (p = d(), h && (Du(), h(p)));
  var _;
  if (_ = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (a & Gu) === 0)
    return _;
  if (h) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, L) {
        return arguments.length > 0 ? ((!L || m || x) && h(L ? _() : A), A) : _();
      })
    );
  }
  var k = !1, S = ((a & Wu) !== 0 ? fs : _s)(() => (k = !1, _()));
  o && n(S);
  var T = (
    /** @type {Effect} */
    kt
  );
  return (
    /** @type {() => V} */
    (function(A, L) {
      if (arguments.length > 0) {
        const C = L ? n(S) : o ? Tt(A) : A;
        return w(S, C), k = !0, i !== void 0 && (i = C), A;
      }
      return Fa && k || (T.f & qn) !== 0 ? S.v : n(S);
    })
  );
}
function mn(e) {
  wn === null && Vi(), Pt(() => {
    const t = an(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function vf(e) {
  wn === null && Vi(), mn(() => () => an(e));
}
const hf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(hf);
function gf(e) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
async function Wn(e, t = {}) {
  const a = await fetch(e + gf(t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const r = await a.json().catch(() => ({}));
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  }
  return a.json();
}
async function Ka(e, t) {
  const a = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function Vl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const jt = {
  // --- reads
  photos: (e) => Wn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Wn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => Wn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => Wn("/api/triage/counts", { ...Vl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Wn("/api/triage/files"),
  screen: (e, t = {}) => Wn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => Wn("/api/triage/tree", { path: e }),
  page: (e, t, a = 500) => Wn("/api/triage/page", { ...Vl(e), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Wn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Ka("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Ka("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Ka("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Ka("/api/triage/override", { sha256: e, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Wn("/api/people"),
  faces: (e) => Wn("/api/people/faces", e),
  name: (e) => Ka("/api/people", e),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Ka("/api/stack", e),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const e = document.documentElement;
    e.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw e.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Ka("/api/reveal", { id: e }),
  revealOrigin: (e) => Ka("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return t;
  },
  rebuildStatus: () => Wn("/api/triage/rebuild")
};
function pf() {
  let e = 0, t = 0;
  return async function(r) {
    const s = ++e, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Dc(e, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => e(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), e(...s);
  }, r;
}
const Zl = ["B", "KB", "MB", "GB", "TB"];
function Hn(e) {
  let t = Number(e) || 0, a = 0;
  for (; t >= 1e3 && a < Zl.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Zl[a]}`;
}
function vt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [mf, _f] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Oa(e, t = "long") {
  return (t === "long" ? mf : _f).format(po(e));
}
const bf = new Intl.DateTimeFormat(void 0, { month: "long" }), yl = new Intl.DateTimeFormat(void 0, { month: "short" }), wf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Fc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function po(e) {
  const [t, a, r] = e.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function yf(e) {
  return e ? { name: yl.format(po(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function xf(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const a = po(e);
  return {
    month: yl.format(a),
    year: t ? e.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Fc.format(a)
  };
}
function kf(e, t, a) {
  if (!e) return [["No date", ""]];
  const r = po(e), s = e.slice(0, 4), o = wf.format(r), l = Fc.format(r);
  return t && a >= 164 ? [[(a >= 202 ? bf : yl).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const xl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], jc = "photos.days";
function Sf() {
  const e = localStorage.getItem(jc);
  return xl.some(({ value: t }) => t === e) ? e : "above";
}
function Mf(e) {
  return localStorage.setItem(jc, e), e;
}
async function Ma(e, t) {
  let a;
  try {
    a = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const Jl = 2e3, Vn = {
  status: () => Ma(""),
  drives: () => Ma("/drives"),
  shots: () => Ma("/shots"),
  pick: () => Ma("/pick", {}),
  scan: (e) => Ma("/scan", e === void 0 ? {} : { source: e }),
  add: () => Ma("/add", {}),
  stop: () => Ma("/stop", {}),
  drop: () => Ma("/drop", {}),
  choose: async (e, t) => {
    for (let a = 0; a < t.length; a += Jl)
      await Ma("/choose", { [e]: t.slice(a, a + Jl) });
  }
}, Jo = (e) => `/api/import/t/${e.s}.webp`, Ef = (e) => `/api/import/p/${e.s}.webp`, Tf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $s = (e) => Tf[e.hint], Bc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Qo = (e) => e ? Oa(e) : "No reliable date";
function Af(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function mo(e, t = 46) {
  if (e.length <= t) return e;
  const a = e.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const $o = (e, t, a = t + "s") => `${vt(e)} ${e === 1 ? t : a}`, el = (e, t) => [e && $o(e, "photo"), t && $o(t, "video")].filter(Boolean).join(" and "), tl = "http://www.w3.org/2000/svg", or = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, za = {
  ...or,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, Rf = [
  { dark: "tint", light: "tintLight", base: or },
  { dark: "sheet", light: "sheetLight", base: za },
  { dark: "control", light: "controlLight", base: za },
  { dark: "ink", light: "inkLight", base: za },
  { dark: "tally", light: "tallyLight", base: za },
  { dark: "tallyInk", light: "tallyInkLight", base: za }
], nl = /* @__PURE__ */ new Set();
let Jn = { ...za };
function Pf() {
  return Jn;
}
function Eo(e) {
  Jn = Lf(e), kl();
  for (const t of nl) t(Jn);
  return Jn;
}
function zf(e) {
  return nl.add(e), () => nl.delete(e);
}
function is(e, t) {
  const a = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(a) ? a : t;
}
function Cf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: gn(is(e.r, t.r), 0, 255),
    g: gn(is(e.g, t.g), 0, 255),
    b: gn(is(e.b, t.b), 0, 255),
    a: gn(is(e.a, t.a), 0, 1)
  };
}
function Lf(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const [r, s] of Object.entries(za))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Cf(t[r], s) : a[r] = is(t[r], s);
  return a;
}
function Gn({ r: e, g: t, b: a, a: r }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(a)}, ${$t(r, 3)})`;
}
function $t(e, t = 2) {
  const a = 10 ** t;
  return Math.round(e * a) / a;
}
function Ql(e, t) {
  const a = 0.4 + gn(e, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - gn(t, 0, 100) / 100) };
}
function $l(e, t) {
  const a = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? gn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return gn(o ** (0.1 + gn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Of = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Nf(e, t, a) {
  const r = gn(a.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const h = [], v = (p, x, _, m) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(m, _);
    S < 0 && (S += Math.PI * 2);
    const T = $t($l(S, a), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${$t(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [p, x, _] of Of)
    for (let m = 0; m <= u; m++) {
      const [k, S] = d[_ ? u - m : m];
      v(p * (i + k), x * (c + S), p * k ** (r - 1), -x * S ** (r - 1));
    }
  return h.push(`rgba(255, 255, 255, ${$t($l(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function kl() {
  const e = Jn, t = document.documentElement.style, a = Ql(e.refFresnelRange, e.refFresnelHardness), r = Ql(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${$t(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${$t(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Gn(e.tint)), t.setProperty("--glass-tint-light", Gn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Gn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Gn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Gn(e.control)), t.setProperty("--glass-ctl-light", Gn(e.controlLight)), t.setProperty("--glass-text-dark", Gn(e.ink)), t.setProperty("--glass-text-light", Gn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Gn(e.tally)), t.setProperty("--glass-tint-tally-light", Gn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Gn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Gn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${$t(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${$t(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${$t(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${$t(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${$t(e.shadowX)}px ${$t(-e.shadowY)}px ${$t(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String($t(gn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${$t(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String($t(Math.log2(gn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${$t(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${$t(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${$t(gn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${$t(r.width)}px`), t.setProperty("--glass-glare-blur", `${$t(r.blur)}px`);
}
function gn(e, t, a) {
  return e < t ? t : e > a ? a : e;
}
function If(e, t, a, r, s, o) {
  const l = Math.abs(e) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Df = 0.75;
function Ff(e, t, a) {
  const r = e / 2, s = t / 2, o = gn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, p) => If(v - r, p - s, r, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const p = 1 - v / d, x = Math.asin(gn(p * p, 0, 1)), _ = Math.asin(gn(Math.sin(x) / c, 0, 1));
    h[v] = Math.tan(x - _) * i;
  }
  return (v, p) => {
    const x = Math.max(-u(v, p), Df);
    if (x >= i) return null;
    const _ = h[Math.round(x / i * d)];
    if (_ === 0) return null;
    const m = 0.75, k = u(v + m, p) - u(v - m, p), S = u(v, p + m) - u(v, p - m), T = Math.hypot(k, S);
    if (T === 0) return null;
    const A = -_ / T;
    return { dx: k * A, dy: S * A };
  };
}
function jf(e, t, a, r) {
  const s = Math.round(e * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let p = 0;
  for (let _ = 0; _ < o; _++)
    for (let m = 0; m < s; m++) {
      const k = r((m + 0.5) / a, (_ + 0.5) / a);
      if (!k) continue;
      const S = _ * s + m;
      h[S] = k.dx, v[S] = k.dy;
      const T = Math.hypot(k.dx, k.dy);
      T > p && (p = T);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let _ = 0; _ < d; _++) {
    const m = _ * 4;
    u[m] = 128 + gn(Math.round(h[_] * x), -127, 127), u[m + 1] = 128 + gn(Math.round(v[_] * x), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const To = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ao(e, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${$t(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Bf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let yr = null, qf = 0;
function Hf() {
  if (yr) return yr;
  const e = document.createElementNS(tl, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), yr = document.createElementNS(tl, "defs"), e.appendChild(yr), document.body.appendChild(e), yr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Bf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, yr;
}
function on(e) {
  const t = `glass-refract-${++qf}`, a = document.createElementNS(tl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Hf().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    e.style.setProperty("--glass-pre", Jn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Jn.blurEdge ? d : "");
  }
  function v() {
    const A = getComputedStyle(e), L = A.borderTopLeftRadius, C = Number.parseFloat(A.getPropertyValue("--glass-roundness"));
    return {
      ...Jn,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : Jn.shapeRadius,
      shapeRoundness: C ? 2 ** C : Jn.shapeRoundness
    };
  }
  function p() {
    r < 2 || s < 2 || e.style.setProperty("--glass-glare", Nf(r, s, v()));
  }
  function x() {
    if (r < 2 || s < 2) return;
    const A = v(), L = jf(r, s, o, Ff(r, s, A)), C = A.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + Ao(L.scale * (1 + C), To[0], "r") + Ao(L.scale, To[1], "g") + Ao(L.scale * (1 - C), To[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const U = getComputedStyle(e).backdropFilter.includes("url(");
    U || (d = "", h()), e.classList.toggle("bends", U), u = c.map((q) => Jn[q]).join(" ");
  }
  function _() {
    i || (i = requestAnimationFrame(() => {
      i = 0, x();
    }));
  }
  const m = new ResizeObserver(([A]) => {
    const L = A.borderBoxSize?.[0], C = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(A.contentRect.width), h: Math.round(A.contentRect.height) };
    C.w === r && C.h === s || (r = C.w, s = C.h, p(), _());
  });
  m.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), _();
  }
  S();
  const T = zf(() => {
    p(), c.map((A) => Jn[A]).join(" ") !== u ? _() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), T(), m.disconnect(), k.removeEventListener("change", S), a.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Yf = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Uf = /* @__PURE__ */ M("<section><!> <!></section>");
function Sl(e, t) {
  let a = ee(t, "title", 3, ""), r = ee(t, "middle", 3, !1);
  var s = Uf();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Yf(), h = f(d);
      I(() => N(h, a())), y(u, d);
    };
    J(l, (u) => {
      a() && u(i);
    });
  }
  var c = g(l, 2);
  xs(c, () => t.children), sn(s, (u) => on?.(u)), I(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(e, s);
}
var Kf = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Wf = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), Gf = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), Xf = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Vf = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Zf = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Jf = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Qf = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), $f = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), ev = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function tv(e, t) {
  St(t, !0);
  const a = (i) => {
    var c = Kf(), u = f(c);
    I(
      (d) => {
        ce(c, "title", t.batch.source), N(u, d);
      },
      [() => mo(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ j(() => t.batch.summary), s = /* @__PURE__ */ j(() => Object.values(n(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ j(() => Object.keys(n(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ j(() => [
    [
      "Added",
      el(n(r).photos, n(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(r).bytes && Hn(n(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(r).discarded && vt(n(r).discarded)
    ],
    [
      "Already in the library",
      n(r).library && vt(n(r).library)
    ],
    [
      "Turned down before",
      n(r).turned_down && vt(n(r).turned_down)
    ],
    [
      "Repeats of another here",
      n(r).repeats && vt(n(r).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && vt(n(s))
    ]
  ].filter((i) => i[1]));
  Sl(e, {
    middle: !0,
    children: (i, c) => {
      var u = ev(), d = Ke(u);
      let h;
      var v = g(f(d));
      {
        var p = (q) => {
          var D = Wf();
          y(q, D);
        }, x = (q) => {
          var D = Gf();
          y(q, D);
        };
        J(v, (q) => {
          n(r).complete ? q(p) : q(x, -1);
        });
      }
      var _ = g(d, 2);
      {
        var m = (q) => {
          var D = Xf(), R = g(Ke(D), 2), F = g(f(R));
          a(F), y(q, D);
        }, k = (q) => {
          var D = Vf(), R = g(Ke(D), 2), F = f(R);
          a(F), y(q, D);
        }, S = (q) => {
          var D = Qf(), R = g(Ke(D), 2), F = f(R), z = g(F);
          a(z);
          var G = g(z), B = g(R, 2), de = f(B);
          ht(de, 17, () => n(r).problems, (Q) => Q.name + Q.why, (Q, ke) => {
            var se = Zf(), fe = f(se), re = f(fe), oe = g(fe, 2), Me = f(oe);
            I(() => {
              N(re, n(ke).name), N(Me, n(ke).why);
            }), y(Q, se);
          });
          var le = g(de, 2);
          {
            var te = (Q) => {
              var ke = Jf(), se = f(ke);
              I((fe) => N(se, `and ${fe ?? ""} more`), [
                () => vt(n(r).problem_count - n(r).problems.length)
              ]), y(Q, ke);
            };
            J(le, (Q) => {
              n(r).problem_count > n(r).problems.length && Q(te);
            });
          }
          I(
            (Q) => {
              N(F, `${Q ?? ""} in `), N(G, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => $o(n(r).problem_count, "file")]
          ), y(q, D);
        };
        J(_, (q) => {
          n(r).complete ? q(m) : n(r).checked ? q(S, -1) : q(k, 1);
        });
      }
      var T = g(_, 2);
      ht(T, 21, () => n(l), ([q, D]) => q, (q, D) => {
        var R = /* @__PURE__ */ j(() => dr(n(D), 2));
        let F = () => n(R)[0], z = () => n(R)[1];
        var G = $f(), B = f(G), de = f(B), le = g(B), te = f(le);
        I(() => {
          N(de, F()), N(te, z());
        }), y(q, G);
      });
      var A = g(T, 2), L = f(A), C = g(L, 2), U = f(C);
      I(() => {
        h = Fe(d, 0, "mark svelte-7wjaef", null, h, { bad: !n(r).complete }), N(U, n(r).photos || n(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", L, function(...q) {
        t.onread?.apply(this, q);
      }), X("click", C, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Mt();
}
zt(["click"]);
const nv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Ml(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), a = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = ts(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = nv[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ts(d)[ts(d).indexOf(t) + u];
    else if (d) {
      const h = ts(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...a.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], p = v ? ts(v) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ts(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function eo(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function to(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var av = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), rv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function qc(e, t) {
  St(t, !0);
  let a = ee(t, "items", 19, () => []), r = ee(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Pt(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), mn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    r()(), d.run();
  }
  var c = rv();
  At("pointerdown", nn, (d) => n(s) && !n(s).contains(d.target) && r()()), At("scroll", nn, () => r()()), At("blur", nn, () => r()()), At("keydown", nn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  ht(c, 21, a, (d) => d.label, (d, h) => {
    var v = av(), p = f(v), x = f(p);
    I(() => N(x, n(h).label)), X("click", v, () => i(n(h))), y(d, v);
  }), Mn(c, (d) => w(s, d), () => n(s)), sn(c, (d) => on?.(d)), I(() => u = Dt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", c, function(...d) {
    Ml?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), da(1, c, () => eo, () => ({ duration: 140 })), da(2, c, () => eo, () => ({ duration: 90 })), y(e, c), Mt();
}
zt(["keydown", "contextmenu", "click"]);
var sv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), ov = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ro(e, t) {
  St(t, !0);
  let a = ee(t, "no", 3, "Keep reviewing"), r = ee(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Pt(() => {
    n(s).showModal(), n(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = ov(), l = f(o), i = f(l), c = f(i), u = g(i, 2);
  xs(u, () => t.children);
  var d = g(u, 2), h = f(d);
  {
    var v = (m) => {
      var k = sv(), S = f(k);
      I(() => N(S, a())), X("click", k, function(...T) {
        t.onno?.apply(this, T);
      }), y(m, k);
    };
    J(h, (m) => {
      a() && m(v);
    });
  }
  var p = g(h, 2);
  let x;
  var _ = f(p);
  sn(o, (m) => on?.(m)), Mn(o, (m) => w(s, m), () => n(s)), I(() => {
    ce(o, "aria-label", t.title), N(c, t.title), x = Fe(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), N(_, t.yes);
  }), At("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), X("click", o, (m) => m.target === n(s) && t.onno()), X("keydown", o, (m) => m.stopPropagation()), X("click", p, function(...m) {
    t.onyes?.apply(this, m);
  }), y(e, o), Mt();
}
zt(["click", "keydown"]);
const rr = 236, lv = 300, Er = 6, Hs = 8, al = 12, iv = 42, ei = 58, Hc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Yc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Bc(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function cv(e, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = ti(a, s, r, t)), s = [];
  }, l = Yc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    a.push({ day: i, top: r, height: ei, indices: u }), r += ei;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (sr([h], t) < rr * 0.8) {
        o();
        const x = [[]];
        for (const m of d.items)
          sr([{ unit: d, items: x.at(-1) }], t) <= rr && x.push([]), x.at(-1).push(m);
        const _ = sr([{ unit: d, items: x[0] }], t);
        x.forEach((m, k) => {
          const S = k === x.length - 1;
          r = ti(a, [{ unit: d, items: m, first: !k, last: S }], r, t, _);
        });
        continue;
      }
      const v = sr(s, t), p = sr([...s, h], t);
      s.length && p < rr && rr / p > v / rr && o(), s.push(h), sr(s, t) <= rr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Rr = (e) => e.unit.items.length > 1;
function Uc(e, t) {
  return Rr(e) || Rr(t) ? al : Er;
}
function sr(e, t) {
  let a = t, r = 0;
  return e.forEach((s, o) => {
    a -= Er * (s.items.length - 1) + (Rr(s) ? Hs * 2 : 0), o && (a -= Uc(e[o - 1], s));
    for (const l of s.items) r += Hc(l);
  }), r ? a / r : 1 / 0;
}
function ti(e, t, a, r, s = 0) {
  const o = sr(t, r), l = s ? Math.min(o, s) : o <= lv ? o : rr, i = Math.round(l), c = t.some(Rr), { first: u, last: d } = t[0], h = c && u ? iv : 0, v = d ? Hs : Er;
  c && e.at(-1)?.panels?.length === 0 && (a += al - Er);
  const p = [], x = [];
  let _ = 0;
  t.forEach((k, S) => {
    S && (_ += Uc(t[S - 1], k));
    const T = Math.round(_);
    if (Rr(k) && (_ += Hs), k.items.forEach((A, L) => {
      L && (_ += Er);
      const C = Math.round(_);
      _ += Hc(A) * l, p.push({ index: A.index, twin: A.twin, x: C, y: h, w: Math.round(_) - C, h: i });
    }), Rr(k)) {
      _ += Hs;
      const { g: A, size: L } = k.unit, C = s ? r : Math.round(_) - T;
      x.push({ g: A, size: L, x: T, w: C, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return e.push({ top: a, height: m, tiles: p, panels: x }), a + m + (c ? d ? al : 0 : Er);
}
function uv(e, t, a) {
  const r = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function dv(e, t, a) {
  let r = t;
  for (; e[r]?.g === e[t].g; ) r += a;
  if (!e[r]) return t;
  for (; a < 0 && e[r - 1]?.g === e[r].g; ) r -= 1;
  return r;
}
function Po(e) {
  return e.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Ys = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, a) => !e.old && !a[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Kc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const fv = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function ni(e, t, a, r = Kc(t)) {
  const s = t.filter((l) => Ys[e].has(l, r, a)), o = Yc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function vv(e) {
  try {
    const t = atob(e), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Wc(e) {
  try {
    const t = Uint8Array.from(atob(e), (z) => z.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, h = r >> 15, v = Math.max(3, h ? c ? 5 : 7 : r & 7), p = Math.max(3, h ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, _ = 0;
    const m = (z, G, B) => {
      const de = [];
      for (let le = 0; le < G; le++)
        for (let te = le ? 0 : 1; te * G < z * (G - le); te++) {
          const Q = t[x + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          de.push((Q / 7.5 - 1) * B);
        }
      return de;
    }, k = m(v, p, i), S = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), A = v / p, L = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), C = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), U = document.createElement("canvas");
    U.width = L, U.height = C;
    const q = U.getContext("2d", { willReadFrequently: !0 }), D = q.createImageData(L, C), R = [], F = [];
    for (let z = 0, G = 0; z < C; z++)
      for (let B = 0; B < L; B++, G += 4) {
        let de = s, le = o, te = l;
        for (let fe = 0; fe < v; fe++) R[fe] = Math.cos(Math.PI / L * (B + 0.5) * fe);
        for (let fe = 0; fe < p; fe++) F[fe] = Math.cos(Math.PI / C * (z + 0.5) * fe);
        for (let fe = 0, re = 0; fe < p; fe++)
          for (let oe = fe ? 0 : 1; oe * p < v * (p - fe); oe++, re++)
            de += k[re] * R[oe] * F[fe] * 2;
        for (let fe = 0, re = 0; fe < 3; fe++)
          for (let oe = fe ? 0 : 1; oe < 3 - fe; oe++, re++) {
            const Me = R[oe] * F[fe] * 2;
            le += S[re] * Me, te += T[re] * Me;
          }
        const Q = de - 2 / 3 * le, ke = (3 * de - Q + te) / 2, se = ke - te;
        D.data[G] = Math.max(0, Math.min(255, Math.round(255 * ke))), D.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * se))), D.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * Q))), D.data[G + 3] = 255;
      }
    return q.putImageData(D, 0, 0), U.toDataURL();
  } catch {
    return null;
  }
}
var hv = /* @__PURE__ */ M("<span> </span>"), gv = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), pv = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function mv(e, t) {
  St(t, !0);
  const a = /* @__PURE__ */ j(() => [
    t.best && "Best",
    $s(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = pv();
  let s, o;
  var l = f(r), i = f(l), c = g(l, 2);
  ht(c, 20, () => n(a), (p) => p, (p, x) => {
    var _ = hv();
    let m;
    var k = f(_);
    I(
      (S) => {
        m = Fe(_, 1, "svelte-1q5l86f", null, m, S), N(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === $s(t.shot) })
      ]
    ), y(p, _);
  });
  var u = g(c, 2), d = f(u);
  {
    var h = (p) => {
      var x = tn("Discard");
      y(p, x);
    }, v = (p) => {
      var x = gv(), _ = Ke(x), m = f(_);
      I(() => N(m, t.shot.old ? "Turned down before" : "Discarded")), y(p, x);
    };
    J(d, (p) => {
      t.kept ? p(h) : p(v, -1);
    });
  }
  I(
    (p, x) => {
      s = Fe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(r, "data-shot", t.shot.s), ce(r, "data-at", t.box.index), o = Dt(r, "", o, p), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", x), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Wc(t.shot.th)})` : null
      }),
      () => Jo(t.shot)
    ]
  ), X("contextmenu", r, function(...p) {
    t.onmenu?.apply(this, p);
  }), X("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), X("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), y(e, r), Mt();
}
zt(["contextmenu", "click"]);
const Gc = "photos.theme", Xc = "dark";
function El() {
  return document.documentElement.dataset.theme === "light" ? "light" : Xc;
}
function _v() {
  const e = localStorage.getItem(Gc), t = e === "dark" || e === "light" ? e : Xc;
  return document.documentElement.dataset.theme = t, t;
}
function Tl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Gc, e), e;
}
var bv = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), wv = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), yv = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function rl(e, t) {
  St(t, !0);
  let a = /* @__PURE__ */ $(Tt(El()));
  const r = /* @__PURE__ */ j(() => n(a) === "dark" ? "White background" : "Black background");
  var s = yv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = bv();
      y(u, d);
    }, c = (u) => {
      var d = wv();
      y(u, d);
    };
    J(l, (u) => {
      n(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    ce(s, "title", n(r)), ce(s, "aria-label", n(r));
  }), X("click", s, () => w(a, Tl(n(a) === "dark" ? "light" : "dark"), !0)), y(e, s), Mt();
}
zt(["click"]);
var xv = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), kv = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Al(e, t) {
  St(t, !0);
  let a = ee(t, "title", 3, "Add photos"), r = ee(t, "children", 3, void 0), s = ee(t, "wide", 3, !1), o = ee(t, "height", 15, 0);
  var l = kv();
  let i;
  var c = f(l), u = f(c), d = f(u), h = g(u, 2), v = f(h);
  {
    var p = (k) => {
      var S = Bn(), T = Ke(S);
      xs(T, r), y(k, S);
    }, x = (k) => {
      var S = xv(), T = f(S);
      I(() => N(T, a())), y(k, S);
    };
    J(v, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var _ = g(h, 2), m = f(_);
  rl(m, {}), sn(c, (k) => on?.(k)), jr(() => Qa(c, "clientHeight", o)), I(() => i = Fe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), y(e, l), Mt();
}
zt(["click"]);
var Sv = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), Mv = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), Ev = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), Tv = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Av = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Rv = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), Pv = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), zv = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Cv = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Lv(e, t) {
  St(t, !0);
  const a = 15, r = /* @__PURE__ */ j(() => t.members[t.index]), s = /* @__PURE__ */ j(() => n(r).twin ?? t.group.find((V) => V.twin)?.twin), o = /* @__PURE__ */ j(() => {
    const V = t.members.findIndex((et) => et.g === n(r).g), ie = t.members.filter((et) => et.g === n(r).g).length, He = ie > a ? t.index : V + Math.floor((ie - 1) / 2), nt = Math.max(0, Math.min(He - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(nt, nt + a).map((et, Ie) => ({ item: et, at: nt + Ie }));
  }), l = /* @__PURE__ */ j(() => t.members.map((V, ie) => ({ item: V, at: ie })).filter(({ item: V, at: ie }) => Math.abs(ie - t.index) < 2 || V.g === n(r).g && Math.abs(ie - t.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(V) {
    if (!V.w || !V.h) return { w: n(i), h: n(c) };
    const ie = Math.min(n(i) / V.w, n(c) / V.h);
    return { w: Math.round(V.w * ie), h: Math.round(V.h * ie) };
  }
  let d = /* @__PURE__ */ $(null);
  Pt(() => {
    n(d).showModal(), n(d).focus();
  });
  let h = /* @__PURE__ */ $(null);
  Pt(() => {
    t.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Cv(), p = f(v), x = f(p), _ = f(x), m = g(x, 2), k = f(m), S = g(m, 2);
  {
    var T = (V) => {
      var ie = Sv(), He = f(ie);
      I((nt) => N(He, nt), [() => $s(n(r))]), y(V, ie);
    }, A = /* @__PURE__ */ j(() => $s(n(r)));
    J(S, (V) => {
      n(A) && V(T);
    });
  }
  var L = g(S, 4), C = f(L), U = g(L, 2);
  sn(U, (V) => on?.(V));
  var q = g(p, 2), D = f(q);
  sn(D, (V) => on?.(V));
  var R = g(D, 2);
  let F;
  var z = f(R);
  ht(z, 21, () => n(l), ({ item: V, at: ie }) => V.s, (V, ie) => {
    let He = () => n(ie).item, nt = () => n(ie).at;
    const et = /* @__PURE__ */ j(() => u(He()));
    var Ie = Mv();
    let at, ot;
    I(
      (ct, it) => {
        ce(Ie, "src", ct), at = Fe(Ie, 1, "svelte-nogjv9", null, at, { now: nt() === t.index }), ot = Dt(Ie, "", ot, it);
      },
      [
        () => Ef(He()),
        () => ({
          width: `${n(et).w ?? ""}px`,
          height: `${n(et).h ?? ""}px`,
          "background-image": `url(${Jo(He()) ?? ""})`
        })
      ]
    ), y(V, Ie);
  });
  var G = g(z, 2);
  {
    var B = (V) => {
      var ie = Ev();
      y(V, ie);
    };
    J(G, (V) => {
      n(s) && V(B);
    });
  }
  var de = g(R, 2);
  {
    var le = (V) => {
      const ie = /* @__PURE__ */ j(() => u(n(s)));
      var He = Tv(), nt = f(He), et = f(nt);
      let Ie;
      var at = g(nt, 2), ot = f(at);
      I(
        (ct) => {
          ce(et, "src", `/d/${n(s).s ?? ""}.webp`), Ie = Dt(et, "", Ie, {
            width: `${n(ie).w ?? ""}px`,
            height: `${n(ie).h ?? ""}px`
          }), N(ot, `Already in your library${ct ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Qo(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(V, He);
    };
    J(de, (V) => {
      n(s) && V(le);
    });
  }
  var te = g(de, 2);
  sn(te, (V) => on?.(V));
  var Q = g(q, 2), ke = f(Q);
  ht(ke, 21, () => n(o), ({ item: V, at: ie }) => V.s, (V, ie) => {
    let He = () => n(ie).item, nt = () => n(ie).at;
    var et = Av();
    let Ie;
    var at = f(et);
    I(
      (ot) => {
        Ie = Fe(et, 1, "small svelte-nogjv9", null, Ie, {
          now: nt() === t.index,
          out: !t.kept[He().s],
          linked: nt() > 0 && t.members[nt() - 1].g === He().g
        }), ce(et, "aria-label", He().files[0]), ce(at, "src", ot);
      },
      [() => Jo(He())]
    ), X("click", et, () => t.ongo(nt() - t.index)), y(V, et);
  }), Mn(ke, (V) => w(h, V), () => n(h));
  var se = g(ke, 2), fe = f(se);
  {
    var re = (V) => {
      var ie = Pv(), He = f(ie);
      {
        var nt = (Ie) => {
          var at = Rv(), ot = g(Ke(at));
          I(() => N(ot, ` of ${t.group.length ?? ""}`)), y(Ie, at);
        }, et = (Ie) => {
          var at = tn();
          I((ot) => N(at, `${ot ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(r)) + 1]), y(Ie, at);
        };
        J(He, (Ie) => {
          t.best ? Ie(nt) : Ie(et, -1);
        });
      }
      y(V, ie);
    };
    J(fe, (V) => {
      t.group.length > 1 && V(re);
    });
  }
  var oe = g(fe, 2);
  let Me;
  var Oe = f(oe), we = g(oe, 2), Se = f(we), Ne = g(Se), We = f(Ne), ve = g(we, 2);
  {
    var Te = (V) => {
      var ie = zv();
      X("click", ie, function(...He) {
        t.onbest?.apply(this, He);
      }), y(V, ie);
    };
    J(ve, (V) => {
      t.group.length > 1 && V(Te);
    });
  }
  sn(se, (V) => on?.(V)), Mn(v, (V) => w(d, V), () => n(d)), I(
    (V, ie, He, nt) => {
      ce(v, "aria-label", n(r).files[0]), N(_, V), N(k, `${ie ?? ""}${He ?? ""} · ${nt ?? ""}`), N(C, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, F = Fe(R, 1, "svelte-nogjv9", null, F, { out: !t.kept[n(r).s] }), te.disabled = t.index === t.members.length - 1, Me = Fe(oe, 1, "state svelte-nogjv9", null, Me, { gone: !t.kept[n(r).s] }), N(Oe, t.kept[n(r).s] ? "Keeping" : "Discarded"), N(Se, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), N(We, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => Qo(Bc(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => Hn(n(r).bytes)
    ]
  ), At("cancel", v, (V) => {
    V.preventDefault(), t.onclose();
  }), At("wheel", v, (V) => V.preventDefault()), X("click", U, function(...V) {
    t.onclose?.apply(this, V);
  }), X("click", D, () => t.ongo(-1)), Qa(z, "clientWidth", (V) => w(i, V)), Qa(z, "clientHeight", (V) => w(c, V)), X("click", te, () => t.ongo(1)), X("click", we, function(...V) {
    t.onflip?.apply(this, V);
  }), y(e, v), Mt();
}
zt(["click"]);
var Ov = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Nv = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Iv = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Dv = /* @__PURE__ */ M("<div><!></div>"), Fv = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), jv = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Bv = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), qv = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Hv = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Yv = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ai = /* @__PURE__ */ M("<li> </li>"), Uv = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Kv = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Wv = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Gv = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Xv = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Vv = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Zv(e, t) {
  St(t, !0);
  let a = ee(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Tt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), v = !1, p = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ $([]), m = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), T = /* @__PURE__ */ $(800), A = /* @__PURE__ */ $(56);
  const L = /* @__PURE__ */ j(() => Kc(n(s))), C = /* @__PURE__ */ j(() => new Set([...n(L).values()].filter((W) => W.length > 1).map((W) => Po(W).s))), U = /* @__PURE__ */ j(() => cv(n(u), n(k))), q = /* @__PURE__ */ j(() => n(U).rows.filter((W) => W.top + W.height > n(S) - r && W.top < n(S) + n(T) + r)), D = /* @__PURE__ */ j(() => {
    const W = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ne of n(s))
      n(o)[ne.s] ? (W.keeping += 1, W.bytes += ne.bytes, ne.k === "video" && (W.videos += 1)) : ne.old || (W.discarding += 1);
    return W;
  }), R = /* @__PURE__ */ j(() => el(n(D).keeping - n(D).videos, n(D).videos)), F = /* @__PURE__ */ j(() => Object.keys(Ys).map((W) => [
    W,
    n(s).reduce((ne, Ae) => ne + (Ys[W].has(Ae, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function z() {
    try {
      w(s, fv((await Vn.shots()).shots)), w(o, Object.fromEntries(n(s).map((W) => [W.s, W.keep])), !0), n(l) ? w(u, ni(n(c), n(s), n(o))) : await le(B.view ?? n(c)), w(l, !0);
    } catch (W) {
      w(i, W.message, !0);
    }
  }
  const G = "photos.import.places";
  let B = {};
  const de = () => {
    n(l) && (B = {
      ...B,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(B)));
  };
  mn(() => {
    const W = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    W.of === t.batch.created_at && (B = W), z();
  });
  async function le(W) {
    de();
    const ne = W === n(c) && n(l) ? 0 : B[W] ?? 0;
    w(c, W, !0), w(u, ni(W, n(s), n(o), n(L))), w(d, 0), w(h, v = !1, !0), await Ja(), scrollTo(0, ne);
  }
  let te = Promise.resolve();
  function Q(W) {
    for (const [ne, Ae] of W) n(o)[ne] = Ae;
    te = te.then(async () => {
      try {
        for (const ne of [!0, !1]) {
          const Ae = W.filter((Ee) => Ee[1] === ne).map((Ee) => Ee[0]);
          Ae.length && await Vn.choose(ne ? "keep" : "discard", Ae);
        }
        w(i, "");
      } catch (ne) {
        await z(), w(i, `That was not saved. ${ne.message}`);
      }
    });
  }
  function ke(W) {
    const ne = W.filter(([Ae, Ee]) => n(o)[Ae.s] !== Ee).map(([Ae, Ee]) => [Ae.s, Ee]);
    return ne.length ? (w(_, [
      ...n(_),
      ne.map(([Ae, Ee]) => [Ae, !Ee])
    ]), Q(ne), !0) : !1;
  }
  function se() {
    const W = n(_).at(-1);
    if (!W) return;
    w(_, n(_).slice(0, -1)), Q(W);
    const ne = n(u).findIndex((Ae) => Ae.s === W[0][0]);
    ne >= 0 && Oe(ne);
  }
  const fe = (W, ne) => ke(n(L).get(W).map((Ae) => [Ae, ne]));
  function re(W) {
    const ne = Po(n(L).get(W));
    ke(n(L).get(W).map((Ae) => [Ae, Ae === ne])), n(p) && n(u).includes(ne) && Oe(n(u).indexOf(ne));
  }
  function oe(W) {
    w(d, W, !0), v = w(p, !0);
  }
  function Me(W) {
    const ne = [
      { label: "Open", run: () => oe(n(u).indexOf(W)) },
      {
        label: n(o)[W.s] ? "Discard" : "Keep",
        run: () => ke([[W, !n(o)[W.s]]])
      }
    ];
    return n(L).get(W.g).length < 2 ? ne : [
      ...ne,
      {
        label: "Keep only the best alike",
        run: () => re(W.g)
      },
      { label: "Keep all alike", run: () => fe(W.g, !0) },
      { label: "Discard all alike", run: () => fe(W.g, !1) }
    ];
  }
  async function Oe(W) {
    w(d, Math.min(Math.max(W, 0), n(u).length - 1), !0), w(h, v = !0, !0), n(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ja();
    const ne = we(n(d));
    if (!ne) return;
    const Ae = n(A) + 30;
    ne.top < scrollY ? scrollTo({ top: ne.top - 12 }) : ne.top + ne.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ne.top + ne.height + Ae - innerHeight + 90 });
  }
  const we = (W) => n(U).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index === W));
  function Se() {
    const W = we(n(d)), ne = W && W.top + n(A) + 30 - scrollY;
    return v && W && ne + W.height > n(A) && ne < innerHeight;
  }
  function Ne(W) {
    if (!W.movementX && !W.movementY) return;
    const ne = W.target.closest("[data-shot]");
    ne && (w(d, Number(ne.dataset.at), !0), v = !0, w(h, !1));
  }
  function We(W) {
    if (n(x) || n(m) || !n(u).length || W.altKey || W.metaKey) return;
    const ne = W.key.length === 1 ? W.key.toLowerCase() : W.key, Ae = n(u)[n(d)];
    if (W.ctrlKey) {
      if (ne !== "z") return;
      se();
    } else if (ne === "Escape") w(p, !1);
    else if (ne === "?") w(x, "keys");
    else if (ne === "u") se();
    else {
      if ((ne === "Enter" || ne === " ") && W.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ve.has(ne)) {
        if (!n(p) && !Se()) Oe(V());
        else if (n(p) && (ne === "ArrowUp" || ne === "ArrowDown"))
          Oe(dv(n(u), n(d), ne === "ArrowDown" ? 1 : -1));
        else if (ne.startsWith("Arrow")) Oe(uv(n(U).rows, n(d), ne));
        else if (ne === "Enter" || ne === " ")
          w(p, !n(p)), w(h, !0);
        else if (ne === "a") fe(Ae.g, !0);
        else if (ne === "b") re(Ae.g);
        else if (ne === "k") ke([[Ae, !0]]);
        else if ((ne === "x" || ne === "Delete") && W.shiftKey) fe(Ae.g, !1);
        else if (ne === "x" || ne === "Delete") {
          const Ee = n(o)[Ae.s];
          ke([[Ae, !Ee]]), Ee && n(p) && Oe(n(d) + 1);
        }
      } else return;
    }
    !n(p) && !W.ctrlKey && ne.length === 1 && w(h, v, !0), W.preventDefault();
  }
  const ve = /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    " ",
    "a",
    "b",
    "k",
    "x",
    "Delete"
  ]);
  function Te(W) {
    const ne = W.filter((Ae) => n(u)[Ae].k === "video").length;
    return el(W.length - ne, ne);
  }
  function V() {
    return n(U).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index !== void 0) && ne.top >= scrollY)?.tiles.find((ne) => ne.index !== void 0).index ?? 0;
  }
  function ie(W) {
    const ne = n(L).get(W.g), Ae = ne.filter((rt) => n(o)[rt.s]), Ee = W.size < ne.length ? `${W.size} of ${ne.length} alike` : `${ne.length} alike`;
    return {
      several: ne.length > 1,
      says: ne.length > 1 ? Ee : "Like one you have",
      twin: ne.length > 1 && ne.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: Ae.length < ne.length ? `keeping ${Ae.length ? vt(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Po(ne),
      all: Ae.length === ne.length,
      none: !Ae.length
    };
  }
  var He = Vv();
  At("keydown", nn, We), At("pagehide", nn, de);
  var nt = Ke(He);
  Al(nt, {
    wide: !0,
    get height() {
      return n(A);
    },
    set height(W) {
      w(A, W, !0);
    },
    children: (W, ne) => {
      var Ae = Bn(), Ee = Ke(Ae);
      ht(Ee, 17, () => n(F), ([rt, lt]) => rt, (rt, lt) => {
        var Qe = /* @__PURE__ */ j(() => dr(n(lt), 2));
        let H = () => n(Qe)[0], me = () => n(Qe)[1];
        var Re = Bn(), ae = Ke(Re);
        {
          var _e = (pe) => {
            var K = Ov();
            let he;
            var Ge = f(K), Be = g(Ge), Je = f(Be);
            I(
              (De) => {
                he = Fe(K, 1, "menu", null, he, { on: n(c) === H() }), ce(K, "aria-pressed", n(c) === H()), N(Ge, `${Ys[H()].label ?? ""} `), N(Je, De);
              },
              [() => vt(me())]
            ), X("click", K, () => le(H())), y(pe, K);
          };
          J(ae, (pe) => {
            (me() || H() === "all" || H() === n(c)) && pe(_e);
          });
        }
        y(rt, Re);
      }), y(W, Ae);
    },
    $$slots: { default: !0 }
  });
  var et = g(nt, 2);
  let Ie;
  var at = f(et);
  let ot;
  ht(at, 21, () => n(q), (W) => W.top, (W, ne) => {
    var Ae = Bn(), Ee = Ke(Ae);
    {
      var rt = (Qe) => {
        var H = jv();
        let me;
        var Re = f(H);
        ht(Re, 17, () => n(ne).panels, (_e) => _e.x, (_e, pe) => {
          var K = Dv();
          let he, Ge;
          var Be = f(K);
          {
            var Je = (De) => {
              const ze = /* @__PURE__ */ j(() => ie(n(pe)));
              var qe = Iv(), Ye = Ke(qe), ut = f(Ye), gt = f(ut), dt = g(ut, 2);
              {
                var _t = (qt) => {
                  var Gt = tn();
                  I((be) => N(Gt, be), [
                    () => [n(ze).twin, n(ze).keeping].filter(Boolean).join(", ")
                  ]), y(qt, Gt);
                };
                J(dt, (qt) => {
                  n(pe).w > 480 && qt(_t);
                });
              }
              var Bt = g(Ye, 2);
              {
                var Zt = (qt) => {
                  var Gt = Nv(), be = Ke(Gt), Pe = g(be, 2), Ue = g(Pe, 2);
                  I(() => {
                    be.disabled = n(ze).best, Pe.disabled = n(ze).all, Ue.disabled = n(ze).none;
                  }), X("click", be, () => re(n(pe).g)), X("click", Pe, () => fe(n(pe).g, !0)), X("click", Ue, () => fe(n(pe).g, !1)), y(qt, Gt);
                };
                J(Bt, (qt) => {
                  n(ze).several && qt(Zt);
                });
              }
              I(() => N(gt, n(ze).says)), y(De, qe);
            };
            J(Be, (De) => {
              n(pe).label && De(Je);
            });
          }
          I(() => {
            he = Fe(K, 1, "panel svelte-1bn1j5r", null, he, { first: n(pe).label, last: n(pe).last }), Ge = Dt(K, "", Ge, {
              left: `${n(pe).x ?? ""}px`,
              width: `${n(pe).w ?? ""}px`,
              height: `${n(pe).h ?? ""}px`
            });
          }), y(_e, K);
        });
        var ae = g(Re, 2);
        ht(ae, 17, () => n(ne).tiles, (_e) => _e.twin ? `twin ${_e.x}` : n(u)[_e.index].s, (_e, pe) => {
          var K = Bn(), he = Ke(K);
          {
            var Ge = (Je) => {
              var De = Fv();
              let ze;
              var qe = f(De);
              I(() => {
                ze = Dt(De, "", ze, {
                  left: `${n(pe).x ?? ""}px`,
                  top: `${n(pe).y ?? ""}px`,
                  width: `${n(pe).w ?? ""}px`,
                  height: `${n(pe).h ?? ""}px`
                }), ce(qe, "src", `/t/${n(pe).twin.s ?? ""}.webp`);
              }), y(Je, De);
            }, Be = (Je) => {
              const De = /* @__PURE__ */ j(() => n(u)[n(pe).index]);
              {
                let ze = /* @__PURE__ */ j(() => n(C).has(n(De).s)), qe = /* @__PURE__ */ j(() => n(h) && n(d) === n(pe).index);
                mv(Je, {
                  get shot() {
                    return n(De);
                  },
                  get box() {
                    return n(pe);
                  },
                  get kept() {
                    return n(o)[n(De).s];
                  },
                  get best() {
                    return n(ze);
                  },
                  get focused() {
                    return n(qe);
                  },
                  onopen: () => oe(n(pe).index),
                  onflip: () => ke([[n(De), !n(o)[n(De).s]]]),
                  onmenu: (Ye) => {
                    Ye.preventDefault(), w(d, n(pe).index, !0), w(m, { x: Ye.clientX, y: Ye.clientY, shot: n(De) });
                  }
                });
              }
            };
            J(he, (Je) => {
              n(pe).twin ? Je(Ge) : Je(Be, -1);
            });
          }
          y(_e, K);
        }), I(() => me = Dt(H, "", me, {
          top: `${n(ne).top ?? ""}px`,
          height: `${n(ne).height ?? ""}px`
        })), y(Qe, H);
      }, lt = (Qe) => {
        var H = Bv();
        let me;
        var Re = f(H), ae = g(Re), _e = f(ae);
        I(
          (pe, K) => {
            me = Dt(H, "", me, { top: `${n(ne).top ?? ""}px` }), N(Re, `${pe ?? ""} `), N(_e, K);
          },
          [
            () => Qo(n(ne).day),
            () => Te(n(ne).indices)
          ]
        ), y(Qe, H);
      };
      J(Ee, (Qe) => {
        n(ne).tiles ? Qe(rt) : Qe(lt, -1);
      });
    }
    y(W, Ae);
  });
  var ct = g(at, 2);
  {
    var it = (W) => {
      var ne = qv(), Ae = f(ne);
      I(() => N(Ae, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(W, ne);
    };
    J(ct, (W) => {
      n(l) && !n(u).length && W(it);
    });
  }
  var yt = g(et, 2);
  {
    var Ce = (W) => {
      var ne = Yv(), Ae = f(ne);
      {
        var Ee = (Je) => {
          var De = Hv(), ze = f(De);
          I(() => N(ze, n(i) || a())), y(Je, De);
        };
        J(Ae, (Je) => {
          (n(i) || a()) && Je(Ee);
        });
      }
      var rt = g(Ae, 2), lt = f(rt);
      let Qe;
      var H = g(f(lt)), me = f(H), Re = g(H, 4);
      let ae;
      var _e = f(Re), pe = g(lt, 2), K = g(pe, 2), he = g(K, 2), Ge = g(he, 2), Be = f(Ge);
      sn(rt, (Je) => on?.(Je)), I(
        (Je, De, ze) => {
          Qe = Dt(lt, "", Qe, Je), N(me, De), ae = Fe(Re, 1, "svelte-1bn1j5r", null, ae, { some: n(D).discarding }), N(_e, ze), he.disabled = !n(_).length, Ge.disabled = !n(l), N(Be, n(R) ? `Add ${n(R)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(n(s).length).length ?? ""}ch` }),
          () => vt(n(D).keeping),
          () => vt(n(D).discarding)
        ]
      ), X("click", pe, () => w(x, "cancel")), X("click", K, () => w(x, "keys")), X("click", he, se), X("click", Ge, () => w(x, "add")), y(W, ne);
    };
    J(yt, (W) => {
      (n(l) || n(i)) && W(Ce);
    });
  }
  var $e = g(yt, 2);
  {
    var je = (W) => {
      {
        let ne = /* @__PURE__ */ j(() => Me(n(m).shot));
        qc(W, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(ne);
          },
          onclose: () => w(m, null)
        });
      }
    };
    J($e, (W) => {
      n(m) && W(je);
    });
  }
  var tt = g($e, 2);
  {
    var Xe = (W) => {
      const ne = /* @__PURE__ */ j(() => n(L).get(n(u)[n(d)].g));
      {
        let Ae = /* @__PURE__ */ j(() => n(C).has(n(u)[n(d)].s));
        Lv(W, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(Ae);
          },
          get group() {
            return n(ne);
          },
          ongo: (Ee) => Oe(n(d) + Ee),
          onflip: () => ke([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => re(n(u)[n(d)].g),
          onclose: () => w(p, !1)
        });
      }
    };
    J(tt, (W) => {
      n(p) && n(u)[n(d)] && W(Xe);
    });
  }
  var Ze = g(tt, 2);
  {
    var mt = (W) => {
      {
        let ne = /* @__PURE__ */ j(() => n(R) ? `Add ${n(R)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ j(() => n(R) ? `Add ${n(R)}` : "Finish");
        Ro(W, {
          get title() {
            return n(ne);
          },
          get yes() {
            return n(Ae);
          },
          onno: () => w(x, ""),
          onyes: async () => {
            w(x, ""), await te, t.onadd();
          },
          children: (Ee, rt) => {
            var lt = Uv(), Qe = f(lt);
            {
              var H = (K) => {
                var he = ai(), Ge = f(he);
                I((Be) => N(Ge, `${Be ?? ""} will be copied into the library.`), [() => Hn(n(D).bytes)]), y(K, he);
              };
              J(Qe, (K) => {
                n(R) && K(H);
              });
            }
            var me = g(Qe, 2);
            {
              var Re = (K) => {
                var he = ai(), Ge = f(he);
                I((Be) => N(Ge, `The ${Be ?? ""} discarded will be remembered as turned down.`), [() => vt(n(D).discarding)]), y(K, he);
              };
              J(me, (K) => {
                n(D).discarding && K(Re);
              });
            }
            var ae = g(me, 2), _e = g(f(ae)), pe = f(_e);
            I(
              (K) => {
                ce(_e, "title", t.batch.source), N(pe, K);
              },
              [() => mo(t.batch.source)]
            ), y(Ee, lt);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ct = (W) => {
      Ro(W, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ne, Ae) => {
          var Ee = Kv();
          y(ne, Ee);
        },
        $$slots: { default: !0 }
      });
    }, It = (W) => {
      Ro(W, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(x, ""),
        onyes: () => w(x, ""),
        children: (ne, Ae) => {
          var Ee = Xv(), rt = Ke(Ee);
          ht(
            rt,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              [
                "↑ ↓",
                "in the large view, the last or next set of look-alikes"
              ],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([lt, Qe]) => lt,
            (lt, Qe) => {
              var H = /* @__PURE__ */ j(() => dr(Qe, 2));
              let me = () => n(H)[0], Re = () => n(H)[1];
              var ae = Gv(), _e = Ke(ae);
              ht(_e, 20, () => me().split(" "), (he) => he, (he, Ge) => {
                var Be = Wv(), Je = f(Be);
                I(() => N(Je, Ge)), y(he, Be);
              });
              var pe = g(_e, 2), K = f(pe);
              I(() => N(K, Re())), y(lt, ae);
            }
          ), y(ne, Ee);
        },
        $$slots: { default: !0 }
      });
    };
    J(Ze, (W) => {
      n(x) === "add" ? W(mt) : n(x) === "cancel" ? W(Ct, 1) : n(x) === "keys" && W(It, 2);
    });
  }
  I(() => {
    Ie = Dt(et, "", Ie, { "padding-top": `${n(A) + 30}px` }), ot = Dt(at, "", ot, { height: `${n(U).height ?? ""}px` });
  }), ff("y", () => n(S), (W) => w(S, W, !0)), Ic("innerHeight", (W) => w(T, W, !0)), X("pointermove", at, Ne), Qa(at, "clientWidth", (W) => w(k, W)), y(e, He), Mt();
}
zt(["click", "pointermove"]);
var Jv = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Qv = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), $v = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), eh = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function th(e, t) {
  St(t, !0);
  let a = ee(t, "error", 3, ""), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    w(s, (await Vn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    w(o, !0), w(i, "");
    try {
      const v = (await Vn.pick()).path;
      v && (w(r, v, !0), await Ja(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      w(i, v.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function h(v) {
    w(l, v, !0), w(i, ""), await t.onscan(v), w(l, "");
  }
  Sl(e, {
    title: "Where are the new photos?",
    children: (v, p) => {
      var x = eh(), _ = g(Ke(x), 2);
      ht(
        _,
        17,
        () => n(s) ?? [],
        (R) => R.path,
        (R, F) => {
          var z = Jv(), G = g(f(z), 2), B = f(G), de = f(B), le = g(B, 2), te = f(le), Q = g(G, 2), ke = f(Q);
          I(
            (se, fe) => {
              z.disabled = !!n(l), ce(z, "title", n(F).path), N(de, n(F).label || "Card"), N(te, `${se ?? ""} · ${fe ?? ""} on it`), N(ke, n(l) === n(F).path ? "Starting…" : "Find new photos");
            },
            [
              () => mo(n(F).path, 40),
              () => Hn(n(F).used)
            ]
          ), X("click", z, () => h(n(F).path)), y(R, z);
        },
        (R) => {
          var F = Qv(), z = f(F);
          I(() => N(z, n(s) ? "Put a card in and it will show up here." : "")), y(R, F);
        }
      );
      var m = g(_, 2), k = g(f(m), 2), S = f(k);
      fl(S);
      var T = g(S, 2), A = f(T), L = g(T, 2);
      let C;
      var U = f(L);
      Mn(L, (R) => w(c, R), () => n(c));
      var q = g(m, 2);
      {
        var D = (R) => {
          var F = $v(), z = f(F);
          I(() => N(z, n(i) || a())), y(R, F);
        };
        J(q, (R) => {
          (n(i) || a()) && R(D);
        });
      }
      I(
        (R, F) => {
          ce(S, "title", n(r)), T.disabled = n(o), N(A, n(o) ? "Choosing…" : "Choose…"), C = Fe(L, 1, "menu", null, C, R), L.disabled = F, N(U, n(l) && n(l) === n(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(r).trim() }),
          () => !n(r).trim() || !!n(l)
        ]
      ), At("submit", m, (R) => {
        R.preventDefault(), h(n(r));
      }), hs(S, () => n(r), (R) => w(r, R)), X("click", T, d), y(v, x);
    },
    $$slots: { default: !0 }
  }), Mt();
}
zt(["click"]);
var nh = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), ah = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), rh = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), sh = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), oh = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), lh = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), ih = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), ch = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), uh = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), dh = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function fh(e, t) {
  St(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ j(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ j(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ j(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ j(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ j(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (x) => n(c) ? Hn(x) : vt(x), d = /* @__PURE__ */ j(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ j(() => n(d) > 0.05 ? Af(n(l).left) : ""), v = /* @__PURE__ */ j(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), p = /* @__PURE__ */ j(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ j(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Sl(e, {
      get title() {
        return n(x);
      },
      children: (_, m) => {
        var k = dh(), S = Ke(k), T = f(S), A = g(S, 2);
        {
          var L = (C) => {
            var U = uh(), q = Ke(U);
            Js(q, () => n(i), (se) => {
              var fe = nh();
              let re;
              var oe = f(fe);
              let Me;
              I(
                (Oe) => {
                  re = Fe(fe, 1, "track svelte-1p70u5a", null, re, { unknown: t.running && !n(d) }), ce(fe, "aria-label", a[n(o)[n(i)]]), ce(fe, "aria-valuenow", Oe), Me = Dt(oe, "", Me, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(se, fe);
            });
            var D = g(q, 2), R = f(D), F = f(R), z = g(R, 2), G = f(z), B = g(D, 2);
            ht(B, 22, () => n(o), (se) => se, (se, fe, re) => {
              var oe = rh();
              let Me;
              var Oe = f(oe), we = f(Oe);
              {
                var Se = (We) => {
                  var ve = ah();
                  y(We, ve);
                };
                J(we, (We) => {
                  n(re) < n(i) && We(Se);
                });
              }
              var Ne = g(Oe);
              I(() => {
                ce(oe, "aria-current", n(re) === n(i) ? "step" : void 0), Me = Fe(oe, 1, "svelte-1p70u5a", null, Me, {
                  done: n(re) < n(i),
                  now: n(re) === n(i),
                  still: !t.running
                }), N(Ne, ` ${a[fe] ?? ""}`);
              }), y(se, oe);
            });
            var de = g(B, 2);
            {
              var le = (se) => {
                var fe = oh(), re = f(fe), oe = f(re), Me = f(oe), Oe = g(oe), we = f(Oe), Se = g(re, 2);
                ht(Se, 17, () => n(v), ([Ne, We]) => Ne, (Ne, We) => {
                  var ve = /* @__PURE__ */ j(() => dr(n(We), 2));
                  let Te = () => n(ve)[0], V = () => n(ve)[1];
                  var ie = sh(), He = f(ie), nt = f(He), et = g(He), Ie = f(et);
                  I(
                    (at) => {
                      Fe(ie, 1, go(Te()), "svelte-1p70u5a"), N(nt, at), N(Ie, V());
                    },
                    [
                      () => t.batch?.files ? vt(t.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), y(Ne, ie);
                }), I(
                  (Ne, We) => {
                    N(Me, Ne), N(we, `found${We ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? vt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Hn(t.batch.bytes)}` : ""
                  ]
                ), y(se, fe);
              };
              J(de, (se) => {
                n(s) || se(le);
              });
            }
            var te = g(de, 2);
            {
              var Q = (se) => {
                var fe = lh(), re = g(f(fe), 2);
                X("click", re, function(...oe) {
                  t.onstop?.apply(this, oe);
                }), y(se, fe);
              }, ke = (se) => {
                var fe = ch(), re = f(fe);
                let oe;
                var Me = f(re), Oe = g(re, 2);
                {
                  var we = (Ne) => {
                    var We = ih();
                    X("click", We, function(...ve) {
                      t.oncancel?.apply(this, ve);
                    }), y(Ne, We);
                  };
                  J(Oe, (Ne) => {
                    n(s) || Ne(we);
                  });
                }
                var Se = g(Oe, 2);
                I(
                  (Ne) => {
                    oe = Fe(re, 1, "svelte-1p70u5a", null, oe, Ne), N(Me, n(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(p)) })
                  ]
                ), X("click", Se, function(...Ne) {
                  t.oncontinue?.apply(this, Ne);
                }), y(se, fe);
              };
              J(te, (se) => {
                t.running ? se(Q) : se(ke, -1);
              });
            }
            I(
              (se) => {
                N(F, `${se ?? ""} `), N(G, t.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(C, U);
          };
          J(A, (C) => {
            t.running !== "drop" && C(L);
          });
        }
        I(
          (C) => {
            ce(S, "title", t.batch?.source), N(T, `${C ?? ""} `);
          },
          [
            () => t.batch ? mo(t.batch.source, 72) : ""
          ]
        ), y(_, k);
      },
      $$slots: { default: !0 }
    });
  }
  Mt();
}
zt(["click"]);
var vh = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), hh = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), gh = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function ph(e, t) {
  St(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Tt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ j(() => n(a)?.batch ?? null), i = /* @__PURE__ */ j(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      w(a, await Vn.status(), !0), w(r, "");
    } catch (_) {
      w(r, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (m) {
      await c(), w(r, m.message, !0);
    }
  }
  Pt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(a)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = _ ? `${_}…` : m ?? "Add photos";
  }), mn(() => {
    let _ = 0;
    const m = async () => {
      (n(a) === null || n(a).running || !n(r)) && await c(), _ = setTimeout(m, n(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(_);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = Bn(), v = Ke(h);
  {
    var p = (_) => {
      {
        let m = /* @__PURE__ */ j(() => n(a).error || n(r));
        Zv(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Vn.add),
          oncancel: () => u(Vn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, x = (_) => {
      var m = gh(), k = Ke(m);
      Al(k, {});
      var S = g(k, 2), T = f(S);
      {
        var A = (D) => {
          var R = vh(), F = f(R);
          I(() => N(F, n(r) || "Loading…")), y(D, R);
        }, L = (D) => {
          var R = hh();
          y(D, R);
        }, C = (D) => {
          {
            let R = /* @__PURE__ */ j(() => n(r) || n(a).error);
            th(D, {
              onscan: (F) => u(() => Vn.scan(F)),
              get error() {
                return n(R);
              }
            });
          }
        }, U = (D) => {
          tv(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, q = (D) => {
          {
            let R = /* @__PURE__ */ j(() => n(i) === "start" ? null : n(l)), F = /* @__PURE__ */ j(() => n(r) || n(a).error);
            fh(D, {
              get batch() {
                return n(R);
              },
              get running() {
                return n(a).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => u(Vn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Vn.add() : Vn.scan()),
              oncancel: () => u(Vn.drop)
            });
          }
        };
        J(T, (D) => {
          n(a) === null ? D(A) : n(a).ready ? n(i) === "start" && n(a).running !== "scan" ? D(C, 2) : n(i) === "done" && !n(a).running ? D(U, 3) : D(q, -1) : D(L, 1);
        });
      }
      y(_, m);
    };
    J(v, (_) => {
      n(i) === "review" && !n(a).running ? _(p) : _(x, -1);
    });
  }
  y(e, h), Mt();
}
class mh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = sc(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const _h = /\(.+\)/, bh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class wh extends mh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = _h.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => bh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => jd(s, "change", o)
    );
  }
}
const Ir = "G:\\photos", ri = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: !1,
    rule: !1,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (e) => ({
      column: "camera",
      op: "=",
      value: e.key === "exif camera" ? 1 : 0
    })
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Ir}\\${t}\\${e.key}` : `${Ir}\\${e.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Folder tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function Vc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = e.slice(0, t), r = Ir.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Rl(e, t) {
  const a = t.toLowerCase();
  return e.some((r) => a === r || a.startsWith(r + "\\"));
}
function yh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const si = { width: "wide", height: "tall", long_edge: "on the long side" };
function no(e) {
  const { column: t, op: a, value: r } = e;
  if (t in si)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${si[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function xh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Zc(e, t) {
  if (!t) return null;
  const a = e.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && xh(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Is = (e, t = Lt, a = Lt, r = Lt, s = Lt) => {
  var o = kh(), l = f(o), i = f(l), c = g(l, 2), u = f(c), d = f(u), h = g(u, 2), v = f(h);
  I(
    (p, x) => {
      Fe(l, 1, go(t()), "svelte-1vgp6n7"), N(i, a()), N(d, p), N(v, x);
    },
    [
      () => r() === void 0 ? "…" : vt(r()),
      () => r() === void 0 ? "" : Hn(s())
    ]
  ), y(e, o);
};
var kh = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Sh = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Mh(e, t) {
  St(t, !0);
  let a = ee(t, "counts", 3, null), r = ee(t, "files", 3, null), s = ee(t, "filesAt", 3, null), o = ee(t, "stale", 3, !1), l = ee(t, "busy", 3, !1);
  const i = /* @__PURE__ */ j(() => r() === "loading");
  var c = Sh(), u = f(c);
  let d;
  var h = g(f(u), 2), v = f(h);
  Is(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = g(v, 2);
  Is(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = g(u, 2), _ = g(f(x), 2), m = f(_);
  let k;
  var S = f(m);
  Is(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = g(S, 2);
  Is(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var A = g(m, 2), L = f(A), C = g(_, 2);
  let U;
  var q = f(C);
  {
    var D = (G) => {
      var B = tn("This can take half a minute.");
      y(G, B);
    }, R = (G) => {
      var B = tn("Rules changed since this count. Recounting can take half a minute.");
      y(G, B);
    }, F = (G) => {
      var B = tn();
      I(() => N(B, `Saved rules only, counted at ${s() ?? ""}.`)), y(G, B);
    }, z = (G) => {
      var B = tn("Not counted yet.");
      y(G, B);
    };
    J(q, (G) => {
      n(i) ? G(D) : o() ? G(R, 1) : r() ? G(F, 2) : G(z, -1);
    });
  }
  I(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Fe(m, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), A.disabled = n(i), N(L, n(i) ? "Counting…" : "Recount"), U = Fe(C, 1, "svelte-1vgp6n7", null, U, { stale: o() });
  }), X("click", A, function(...G) {
    t.onfiles?.apply(this, G);
  }), y(e, c), Mt();
}
zt(["click"]);
function Jc(e, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Eh(e, t, a) {
  const r = t[e.name] ?? [];
  return e.one && !r.length ? a === e.options[0]?.value : r.includes(a);
}
function Th(e, t, a) {
  if (e.one) return a === e.options[0].value ? [] : [a];
  const r = t[e.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Qc(e, t) {
  return e.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
const Us = [768, 1536], Ah = 0.9, kn = globalThis.document?.documentElement.dataset.hosted !== void 0, ao = (e, t = kn) => t ? `/p/384/${e}` : `/t/${e}.webp`, Rh = (e, t = kn) => t ? `/p/160/${e}` : `/t/${e}.webp`, lr = (e) => Us.find((t) => e * Ah <= t) ?? Us[Us.length - 1], ro = (e, t = 1 / 0, a = kn) => a ? `/p/${lr(t)}/${e}` : `/${lr(t) === Us[0] ? "m" : "d"}/${e}.webp`;
let oi = "";
var Ph = /* @__PURE__ */ M('<span class="badge"> </span>'), zh = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ch = /* @__PURE__ */ M('<button class="link">Name people</button>'), Lh = /* @__PURE__ */ M('<button class="link">Clear</button>'), Oh = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Nh = /* @__PURE__ */ M('<span class="n"> </span>'), Ih = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Dh = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), Fh = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), jh = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function $c(e, t) {
  St(t, !0);
  let a = ee(t, "dimensions", 19, () => []), r = ee(t, "filters", 19, () => ({})), s = ee(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, i = (A) => {
    const [L, C] = [
      l[a()[A - 1]?.name],
      l[a()[A].name]
    ];
    return L !== void 0 && C !== void 0 && L !== C;
  };
  let c = /* @__PURE__ */ $(Tt(oi)), u = /* @__PURE__ */ $("");
  const d = (A) => r()[A] ?? [], h = /* @__PURE__ */ j(() => a().find((A) => A.name === n(c)) ?? a().find((A) => d(A.name).length > 0) ?? a().find(({ one: A, options: L }) => !A && L.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ j(() => n(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ j(() => (n(h)?.options ?? []).filter((A) => n(v).every((L) => A.label.toLowerCase().includes(L))));
  function x(A) {
    w(c, oi = A, !0), w(u, "");
  }
  function _(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), w(u, ""));
  }
  var m = jh(), k = f(m);
  ht(k, 23, a, (A) => A.name, (A, L, C, U) => {
    const q = /* @__PURE__ */ j(() => d(n(L).name).length);
    var D = zh();
    let R;
    var F = f(D), z = f(F), G = g(F, 2);
    {
      var B = (de) => {
        var le = Ph(), te = f(le);
        I(() => N(te, n(q))), y(de, le);
      };
      J(G, (de) => {
        n(q) && de(B);
      });
    }
    I(
      (de) => {
        R = Fe(D, 1, "item kind svelte-19tg5h7", null, R, de), ce(D, "aria-selected", n(L) === n(h)), ce(D, "data-current", n(L) === n(h)), N(z, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(h),
          starts: i(n(C))
        })
      ]
    ), X("click", D, () => x(n(L).name)), y(A, D);
  });
  var S = g(k, 2);
  {
    var T = (A) => {
      var L = Fh(), C = f(L), U = f(C), q = f(U), D = g(U, 2);
      {
        var R = (te) => {
          var Q = Ch();
          X("click", Q, () => location.assign("/people")), y(te, Q);
        };
        J(D, (te) => {
          n(h).name === "person" && !kn && te(R);
        });
      }
      var F = g(D, 2);
      {
        var z = (te) => {
          var Q = Lh();
          X("click", Q, () => s()(n(h).name, [])), y(te, Q);
        }, G = /* @__PURE__ */ j(() => d(n(h).name).length);
        J(F, (te) => {
          n(G) && te(z);
        });
      }
      var B = g(C, 2);
      {
        var de = (te) => {
          var Q = Oh();
          I(() => ce(Q, "aria-label", `Search ${n(h).title ?? ""}`)), X("keydown", Q, _), hs(Q, () => n(u), (ke) => w(u, ke)), y(te, Q);
        };
        J(B, (te) => {
          n(h).options.length > o && te(de);
        });
      }
      var le = g(B, 2);
      ht(
        le,
        21,
        () => n(p),
        (te) => te.value,
        (te, Q) => {
          const ke = /* @__PURE__ */ j(() => Eh(n(h), r(), n(Q).value));
          var se = Ih();
          let fe;
          var re = f(se), oe = g(re, 2), Me = f(oe), Oe = g(oe, 2);
          {
            var we = (Se) => {
              var Ne = Nh(), We = f(Ne);
              I((ve) => N(We, ve), [() => vt(n(Q).count)]), y(Se, Ne);
            };
            J(Oe, (Se) => {
              n(Q).count !== null && Se(we);
            });
          }
          I(() => {
            fe = Fe(se, 1, "item", null, fe, { on: n(ke) }), ce(se, "role", n(h).one ? "radio" : "checkbox"), ce(se, "aria-checked", n(ke)), ce(se, "title", n(Q).label), Fe(re, 1, go(n(h).one ? "tickmark" : "box")), N(Me, n(Q).label);
          }), X("click", se, () => s()(n(h).name, Th(n(h), r(), n(Q).value))), y(te, se);
        },
        (te) => {
          var Q = Dh(), ke = f(Q);
          I((se) => N(ke, se), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(te, Q);
        }
      ), I(() => {
        ce(L, "aria-label", n(h).title), N(q, n(h).title), ce(le, "role", n(h).one ? "radiogroup" : null), ce(le, "aria-label", n(h).one ? n(h).title : null);
      }), y(A, L);
    };
    J(S, (A) => {
      n(h) && A(T);
    });
  }
  y(e, m), Mt();
}
zt(["click", "keydown"]);
const eu = "photolib.mix";
function Bh(e, t) {
  return e[t.name] ?? t.start;
}
function qh(e, t, a) {
  const { [t.name]: r, ...s } = e;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function tu(e) {
  return Object.keys(e).length > 0;
}
function Hh(e, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([r]) => a.has(r)));
}
function Yh(e) {
  const t = Object.keys(e).sort().map((a) => `${a}:${e[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Uh(e, t = Math.random) {
  const a = e.filter((s) => s.style), r = {};
  for (const s of e)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function Kh() {
  try {
    const e = JSON.parse(localStorage.getItem(eu) ?? "{}"), t = Object.entries(e ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Wh(e) {
  try {
    localStorage.setItem(eu, JSON.stringify(e));
  } catch {
  }
  return e;
}
var Gh = /* @__PURE__ */ M('<button class="link">Reset</button>'), Xh = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Vh = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Zh = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function nu(e, t) {
  St(t, !0);
  let a = ee(t, "groups", 19, () => []), r = ee(t, "mix", 19, () => ({})), s = ee(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ $(Tt({ ...r() }));
  const l = Dc((k) => s()(k), 220);
  vf(() => l.now(Nl(n(o))));
  const i = /* @__PURE__ */ j(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    w(o, qh(n(o), k, S), !0), l(Nl(n(o)));
  }
  function u(k) {
    w(o, k, !0), l.now(k);
  }
  var d = Zh(), h = f(d), v = g(f(h), 2), p = g(v, 2);
  {
    var x = (k) => {
      var S = Gh();
      X("click", S, () => u({})), y(k, S);
    }, _ = /* @__PURE__ */ j(() => tu(n(o)));
    J(p, (k) => {
      n(_) && k(x);
    });
  }
  var m = g(h, 2);
  ht(m, 21, a, (k) => k.title, (k, S) => {
    var T = Vh(), A = f(T), L = f(A), C = g(A, 2);
    ht(C, 17, () => n(S).sliders, (U) => U.name, (U, q) => {
      const D = /* @__PURE__ */ j(() => Bh(n(o), n(q)));
      var R = Xh();
      let F;
      var z = f(R), G = f(z), B = g(z, 2);
      let de;
      var le = f(B);
      I(
        (te) => {
          ce(R, "title", n(q).about), F = Fe(R, 1, "svelte-1t49skv", null, F, { moved: n(q).name in n(o) }), N(G, n(q).label), de = Dt(B, "", de, { "--at": (n(D) + 100) / 200 }), Pa(le, n(D)), ce(le, "aria-label", n(q).label), ce(le, "aria-valuetext", te);
        },
        [
          () => n(D) === 0 ? "Not counted" : `${Math.abs(n(D))}% ${n(D) < 0 ? "less" : "more"}`
        ]
      ), X("input", le, (te) => c(n(q), te.currentTarget.valueAsNumber)), X("dblclick", le, () => c(n(q), n(q).start)), y(U, R);
    }), I(() => N(L, n(S).title)), y(k, T);
  }), X("click", v, () => u(Uh(n(i)))), y(e, d), Mt();
}
zt(["click", "input", "dblclick"]);
var Jh = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ns(e, t) {
  St(t, !0);
  let a = ee(t, "left", 3, 0), r = /* @__PURE__ */ $(null);
  mn(() => {
    const i = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Jh();
  let o;
  var l = f(s);
  xs(l, () => t.children), Mn(s, (i) => w(r, i), () => n(r)), sn(s, (i) => on?.(i)), I(() => {
    ce(s, "aria-label", t.label), o = Dt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    Ml?.apply(this, i);
  }), da(1, s, () => eo, () => ({ duration: 180 })), da(2, s, () => eo, () => ({ duration: 110 })), y(e, s), Mt();
}
zt(["keydown"]);
var Qh = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), $h = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), eg = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), tg = /* @__PURE__ */ M("<!> <!>", 1), ng = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), ag = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function au(e, t) {
  St(t, !0);
  let a = ee(t, "offered", 3, null), r = ee(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ee(t, "none", 3, !1), o = ee(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ j(() => a()?.levels ?? []), i = /* @__PURE__ */ j(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(T) {
    const A = { ...t.stacking, ...T };
    r().photos > 0 ? w(c, A, !0) : o()(A);
  }
  function d(T) {
    T !== n(i) && u({ level: T === a().default ? null : T });
  }
  var h = ag(), v = f(h), p = g(f(v), 2);
  let x;
  var _ = g(v, 2);
  {
    var m = (T) => {
      var A = tg(), L = Ke(A);
      {
        var C = (D) => {
          var R = $h(), F = g(f(R), 2);
          ht(F, 21, () => n(l), (B) => B.value, (B, de) => {
            var le = Qh();
            let te;
            var Q = f(le);
            I(() => {
              te = Fe(le, 1, "segment", null, te, { on: n(de).value === n(i) }), ce(le, "aria-checked", n(de).value === n(i)), N(Q, n(de).label);
            }), X("click", le, () => d(n(de).value)), y(B, le);
          });
          var z = g(F, 2), G = f(z);
          I((B) => N(G, B), [
            () => n(l).find((B) => B.value === n(i))?.hint ?? ""
          ]), y(D, R);
        };
        J(L, (D) => {
          n(l).length && D(C);
        });
      }
      var U = g(L, 2);
      {
        var q = (D) => {
          var R = eg();
          y(D, R);
        };
        J(U, (D) => {
          s() && D(q);
        });
      }
      y(T, A);
    };
    J(_, (T) => {
      t.stacking.on && T(m);
    });
  }
  var k = g(_, 2);
  {
    var S = (T) => {
      var A = ng(), L = f(A), C = f(L), U = g(L, 2), q = f(U), D = g(q, 2);
      I(
        (R) => N(C, `This clears your selection of ${R ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(r().photos)]
      ), X("click", q, () => w(c, null)), X("click", D, () => {
        const R = n(c);
        w(c, null), o()(R);
      }), y(T, A);
    };
    J(k, (T) => {
      n(c) && T(S);
    });
  }
  I(() => {
    ce(v, "aria-checked", t.stacking.on), x = Fe(p, 1, "switch", null, x, { on: t.stacking.on });
  }), X("click", v, () => u({ on: !t.stacking.on })), y(e, h), Mt();
}
zt(["click"]);
const rn = 4, qr = 220, ru = 380, so = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, li = 384, rg = 0.9;
function sg(e, t, a, r) {
  return e.w && e.h && Math.max(e.w, e.h) <= li ? !1 : Math.max(t, a) * r >= li * rg;
}
const og = 3;
function su(e, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (so[e]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function _o(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Pl = 28, sl = 34, lg = 24, oo = 28, ou = 14, ii = 6, ig = 2, cg = 0.375, ug = 0.95, dg = 2e-3, fg = 0.01, vg = 0.12, hg = 960, gg = 0.02, pg = 800, mg = 640, _g = 1.5, bg = 3, zl = 8;
function Ca(e, t, a) {
  let r = e[t].d ?? "";
  for (let s = t + 1; a && s <= t + zl && s < e.length; s++) {
    const o = e[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const ci = 2 ** 20;
function wg(e, t, a, r, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Ca(e, t - 1, s) : void 0;
  for (let h = t; h < e.length; h++) {
    const v = Math.round(_o(e[h]) * ci) / ci, p = s ? Ca(e, h, s) : u;
    l[h - t + 1] = l[h - t] + v, i[h - t + 1] = i[h - t] + v * su(r, e[h]), c[h - t + 1] = c[h - t] + (p === u ? 0 : 1), u = p;
  }
  const d = (h, v) => c[v - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, v) => l[v - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => d(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, v) {
      const p = d(h + 1, v), x = o ? (oo + rn) * d(h, v) + ou * p : (Pl - rn) * p;
      return (a - rn * (v - h - 1) - x + i[v - t] - i[h - t]) / (l[v - t] - l[h - t]);
    }
  };
}
function yg(e, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let _ = e, m; _ < t; _ = m) {
    for (m = _ + 1; m < t && !l(m); ) m++;
    (s || !l(_) || o(_, m) < a * ug) && u.fill(1, _ - e, m - e);
  }
  const d = (_) => _ === e || _ === t || l(_) || u[_ - e] === 1, h = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  h[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const m = _ === t ? r : l(_), k = u[_ - 1 - e];
    for (let S = _ - 1; S >= e && !(u[S - e] !== k || k && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const T = o(S, _);
      let A = Math.log(T / a) ** 2;
      if (T < a && A >= h[_ - e]) break;
      let L = 0;
      if (T > a) {
        const U = dg + (m ? fg : vg) * (1 - a / T);
        _ === t && !r ? A = 0 : !s && U < A && ([A, L] = [U, 1]);
      }
      s && !l(S) && i(S + 1, _) && (A += gg);
      const C = h[S - e] + A;
      C < h[_ - e] && (h[_ - e] = C, v[_ - e] = S, p[_ - e] = L);
    }
  }
  const x = [];
  for (let _ = t; _ > e; _ = x[0].from) {
    const m = v[_ - e];
    x.unshift({ from: m, to: _, height: o(m, _), short: p[_ - e] === 1 });
  }
  return x;
}
function xg(e, t, a, r, s, o, l, i, c) {
  const u = r || !l ? e.length : e.length - zl, d = wg(e, t, a, o, l, i), h = a <= mg && c >= ru, v = h ? a * _g : c / (1 + cg * c / a), p = h ? a * bg : pg, x = a <= hg;
  let _ = t, m = t;
  for (; _ < u; ) {
    for (; m < u && d.wide(_, m) * v < a * ii; ) m++;
    const k = d.wide(_, m) * v < a * ii;
    if (k && !r) break;
    const S = yg(_, m, v, k, x, d);
    k || (S.length = Math.max(1, S.length - ig));
    for (const T of S) {
      const A = T.short || T.height > p;
      s(T.from, T.to, Math.round(A ? v : T.height), A), _ = T.to;
    }
  }
  return _;
}
function ol(e, t, a, r, s, o, l = null, i = !1, c = qr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + rn : 0;
  return xg(t, a, r, s, (v, p, x, _ = !1) => {
    const m = [];
    for (let S = v; l && S < p; S++) {
      const T = Ca(t, S, l), A = S > 0 ? Ca(t, S - 1, l) : void 0;
      T !== A && m.push({ at: S, day: T, month: A === void 0 || T?.slice(0, 7) !== A?.slice(0, 7) });
    }
    const k = m.length && !i ? sl + (v > 0 ? lg : 0) : 0;
    e.push({ top: d + k, height: x, from: v, to: p, lead: k, loose: _, days: m, beside: i }), d += k + x + rn;
  }, o, l, i, c);
}
function Na(e, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += oo + rn + (l > e.from ? ou : 0) : l > e.from && (o += Pl - rn));
    const i = su(r, t[l]), c = Math.round(_o(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + rn;
  }
  return s;
}
function zo(e, t, a, r) {
  if (!e.days.length) return [];
  const s = Na(e, t, a, r);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - rn - oo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: oo, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - Pl / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: e.top - sl, height: sl };
  });
}
function kg(e, t) {
  const a = (e.m ?? []).filter((r) => r.id !== e.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function ll(e, t) {
  return so[e] ? kg(t, so[e].steps.length) : [];
}
function lu(e, t, a, r) {
  const { steps: s, lean: o } = so[e], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, h = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + og * (u + 1) / t) };
  });
}
function Co(e, t, a, r, s) {
  const o = Sn(e, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Na(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Sn(e, t, a) {
  if (!e.length) return null;
  let r = 0, s = e.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    e[l].top + e[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = e.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    e[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Dr = [95, 125, 165, qr, 290, ru], Cl = Dr.flatMap((e, t) => t ? [Math.round(Math.sqrt(Dr[t - 1] * e)), e] : [e]);
function Pr(e) {
  const t = (a) => Math.abs(Math.log(a / e));
  return Cl.reduce((a, r) => t(r) < t(a) ? r : a);
}
const gs = Dr[0], Ll = Dr[Dr.length - 1], iu = "photos.zoom";
function ds(e, t, a = Dr) {
  const r = Pr(e);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function cu(e) {
  return 100 * Math.log(e / gs) / Math.log(Ll / gs);
}
function uu(e) {
  return Math.round(gs * (Ll / gs) ** (e / 100));
}
function Sg() {
  const e = Number(localStorage.getItem(iu));
  return e >= gs && e <= Ll ? e : qr;
}
function Mg(e) {
  return localStorage.setItem(iu, String(e)), e;
}
var Eg = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Tg = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ui(e, t) {
  St(t, !0);
  const a = (h, v = Lt, p = Lt, x = Lt, _ = Lt, m = Lt, k = Lt, S = Lt, T = Lt) => {
    const A = /* @__PURE__ */ j(() => ds(t.size, v()));
    var L = Eg(), C = f(L), U = f(C);
    I(() => {
      ce(L, "title", x()), ce(L, "aria-label", p()), ce(L, "aria-disabled", n(A) === null), ce(U, "x", _()), ce(U, "y", m()), ce(U, "width", k()), ce(U, "height", S()), ce(U, "rx", T());
    }), X("click", L, () => n(A) !== null && t.onzoom(n(A))), y(h, L);
  }, r = /* @__PURE__ */ j(() => cu(t.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const p = ds(t.size, v, Cl);
    p !== null && t.onzoom(p);
  }
  var o = Tg(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = g(l, 2);
  let c;
  var u = g(f(i), 6), d = g(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (h) => {
      c = Dt(i, "", c, { "--at": n(r) / 100 }), ce(u, "aria-valuetext", `${h ?? ""} pixels tall`), Pa(u, n(r));
    },
    [() => Pr(t.size)]
  ), X("keydown", u, s), X("input", u, (h) => t.onzoom(uu(h.currentTarget.valueAsNumber))), y(e, o), Mt();
}
zt(["click", "keydown", "input"]);
var Ag = /* @__PURE__ */ M('<span class="badge"> </span>'), Rg = /* @__PURE__ */ M("Filters<!>", 1), Pg = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), zg = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Cg = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Lg = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Og = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Ng = /* @__PURE__ */ M("<div><!> <!></div>"), Ig = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Dg = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Fg = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), jg = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Bg = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), qg = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Hg = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Yg = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Ug = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Kg = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), Wg = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Gg = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Xg = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Vg = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Zg(e, t) {
  St(t, !0);
  const a = (K, he = Lt, Ge) => {
    let Be = /* @__PURE__ */ _s(() => ul(Ge?.(), !1));
    var Je = Pg();
    let De;
    var ze = f(Je);
    {
      var qe = (dt) => {
        var _t = tn();
        I(() => N(_t, n(Oe))), y(dt, _t);
      }, Ye = (dt) => {
        var _t = tn("Style");
        y(dt, _t);
      }, ut = (dt) => {
        var _t = Rg(), Bt = g(Ke(_t));
        {
          var Zt = (qt) => {
            var Gt = Ag(), be = f(Gt);
            I(() => N(be, n(we))), y(qt, Gt);
          };
          J(Bt, (qt) => {
            n(we) && qt(Zt);
          });
        }
        y(dt, _t);
      }, gt = (dt) => {
        var _t = tn();
        I(() => N(_t, i().on ? "Stacks" : "Stacks off")), y(dt, _t);
      };
      J(ze, (dt) => {
        he() === "sort" ? dt(qe) : he() === "mix" ? dt(Ye, 1) : he() === "filters" ? dt(ut, 2) : dt(gt, -1);
      });
    }
    I(() => {
      De = Fe(Je, 1, "menu svelte-zne36e", null, De, { open: n(te) === he(), on: n(Be) }), ce(Je, "aria-expanded", n(te) === he());
    }), X("click", Je, (dt) => He(he(), dt)), y(K, Je);
  };
  let r = ee(t, "facets", 3, null), s = ee(t, "filters", 19, () => ({})), o = ee(t, "sort", 3, "newest"), l = ee(t, "dates", 3, null), i = ee(t, "stacking", 19, () => ({ on: !1, level: null })), c = ee(t, "total", 3, null), u = ee(t, "tiles", 3, null), d = ee(t, "stacked", 3, null), h = ee(t, "loading", 3, !1), v = ee(t, "day", 3, null), p = ee(t, "selecting", 3, !1), x = ee(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ee(t, "onfilter", 3, () => {
  }), m = ee(t, "onsort", 3, () => {
  }), k = ee(t, "mixes", 3, null), S = ee(t, "mix", 19, () => ({})), T = ee(t, "onmix", 3, () => {
  }), A = ee(t, "ondates", 3, () => {
  }), L = ee(t, "onstack", 3, () => {
  }), C = ee(t, "onzoom", 3, () => {
  }), U = ee(t, "onclear", 3, () => {
  }), q = ee(t, "onday", 3, () => {
  }), D = ee(t, "onleaveday", 3, () => {
  }), R = ee(t, "onselecting", 3, () => {
  }), F = ee(t, "oncopy", 3, () => {
  }), z = ee(t, "ondeselect", 3, () => {
  }), G = ee(t, "onstackthese", 3, null), B = ee(t, "fixing", 3, !1), de = ee(t, "ontriage", 3, () => {
  }), le = ee(t, "onsignout", 3, null), te = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), Q = /* @__PURE__ */ $(null), ke = /* @__PURE__ */ $(0), se = /* @__PURE__ */ $(null);
  const fe = /* @__PURE__ */ j(() => u() ?? c()), re = /* @__PURE__ */ j(() => i().on ? d() ?? 0 : 0), oe = /* @__PURE__ */ j(() => Jc(r(), s())), Me = /* @__PURE__ */ j(() => r()?.sorts ?? []), Oe = /* @__PURE__ */ j(() => n(Me).find((K) => K.value === o())?.label ?? o()), we = /* @__PURE__ */ j(() => Object.values(s()).reduce((K, he) => K + he.length, 0)), Se = /* @__PURE__ */ j(() => Qc(n(oe), s()));
  function Ne(K) {
    _()(K.dimension, s()[K.dimension].filter((he) => he !== K.value));
  }
  let We = /* @__PURE__ */ $(!1);
  const ve = /* @__PURE__ */ j(() => n(te) === "filters" ? n(We) : n(Se).length > 0), Te = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, V = /* @__PURE__ */ j(() => Math.min(Te[n(te)] ?? 0, n(ke))), ie = /* @__PURE__ */ j(() => Math.max(0, Math.min((n(se)?.offsetLeft ?? 0) - 13, n(ke) - n(V))));
  function He(K, he) {
    w(se, he.currentTarget, !0), w(We, n(Se).length > 0), w(te, n(te) === K ? "" : K, !0);
  }
  function nt() {
    w(te, ""), n(se)?.focus({ preventScroll: !0 });
  }
  function et(K) {
    K.key === "Escape" && n(te) && nt();
  }
  function Ie(K) {
    n(te) && !K.target.closest(".popover, [aria-haspopup]") && w(te, "");
  }
  function at(K) {
    n(te) && !K.target.closest(".popover, [aria-haspopup]") && w(te, "");
  }
  Pt(() => {
    v()?.day, w(te, "");
  }), mn(() => {
    const K = new ResizeObserver(([he]) => {
      const Ge = Math.round(he.borderBoxSize?.[0]?.blockSize ?? he.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ge + "px");
    });
    return K.observe(n(Q)), () => {
      K.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = Vg();
  At("keydown", nn, et), At("pointerdown", nn, Ie), At("focusin", nn, at);
  var ct = Ke(ot), it = f(ct), yt = f(it);
  let Ce;
  var $e = f(yt), je = f($e), tt = f(je), Xe = g(je, 2), Ze = f(Xe), mt = g(Xe, 2);
  {
    var Ct = (K) => {
      var he = zg(), Ge = g(Ke(he), 2), Be = f(Ge), Je = g(Ge, 2), De = f(Je);
      I(
        (ze) => {
          N(Be, ze), N(De, n(re) === 1 ? "stack" : "stacks");
        },
        [() => vt(n(re))]
      ), y(K, he);
    };
    J(mt, (K) => {
      n(re) && K(Ct);
    });
  }
  sn(yt, (K) => on?.(K));
  var It = g(it, 2), W = f(It);
  let ne;
  var Ae = f(W);
  {
    var Ee = (K) => {
      var he = Cg(), Ge = Ke(he), Be = f(Ge), Je = g(Ge, 2), De = f(Je), ze = g(De, 2), qe = f(ze), Ye = g(ze, 2), ut = g(Je, 2), gt = f(ut);
      a(gt, () => "stacks", () => !i().on);
      var dt = g(gt, 2);
      ui(dt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return C();
        }
      });
      var _t = g(dt, 2);
      rl(_t, {}), I(
        (Bt, Zt, qt) => {
          ce(De, "title", Bt), De.disabled = !v().previous, N(qe, Zt), ce(Ye, "title", qt), Ye.disabled = !v().next;
        },
        [
          () => v().previous ? Oa(v().previous) : "No earlier photos",
          () => Oa(v().day),
          () => v().next ? Oa(v().next) : "No later photos"
        ]
      ), X("click", Be, () => D()()), X("click", De, () => q()(v().previous)), X("click", Ye, () => q()(v().next)), y(K, he);
    }, rt = (K) => {
      var he = Ig(), Ge = Ke(he), Be = f(Ge);
      a(Be, () => "sort");
      var Je = g(Be, 2);
      {
        var De = (be) => {
          {
            let Pe = /* @__PURE__ */ j(() => tu(S()));
            a(be, () => "mix", () => n(Pe));
          }
        };
        J(Je, (be) => {
          k() && be(De);
        });
      }
      var ze = g(Je, 2);
      a(ze, () => "filters", () => n(we) > 0);
      var qe = g(ze, 2);
      a(qe, () => "stacks", () => !i().on);
      var Ye = g(qe, 2);
      let ut;
      var gt = g(Ye, 2);
      {
        var dt = (be) => {
          var Pe = Ng();
          let Ue;
          var bt = f(Pe);
          ht(bt, 17, () => n(Se), (Yt) => Yt.dimension + " " + Yt.value, (Yt, Jt) => {
            var yn = Lg(), na = f(yn), Yn = f(na);
            I(() => {
              ce(yn, "title", `${n(Jt).title ?? ""}: ${n(Jt).label ?? ""}`), ce(yn, "aria-label", `Remove ${n(Jt).title ?? ""}: ${n(Jt).label ?? ""}`), N(Yn, n(Jt).label);
            }), X("click", yn, () => Ne(n(Jt))), y(Yt, yn);
          });
          var Kt = g(bt, 2);
          {
            var ye = (Yt) => {
              var Jt = Og();
              X("click", Jt, () => U()()), y(Yt, Jt);
            };
            J(Kt, (Yt) => {
              n(Se).length > 1 && Yt(ye);
            });
          }
          I(() => Ue = Fe(Pe, 1, "chips svelte-zne36e", null, Ue, { waiting: !n(ve) })), y(be, Pe);
        };
        J(gt, (be) => {
          (n(Se).length || n(ve)) && be(dt);
        });
      }
      var _t = g(Ge, 2), Bt = f(_t);
      ui(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return C();
        }
      });
      var Zt = g(Bt, 2);
      rl(Zt, {});
      var qt = g(Zt, 2);
      let Gt;
      I(() => {
        ut = Fe(Ye, 1, "menu svelte-zne36e", null, ut, { on: p() }), ce(Ye, "aria-checked", p()), Gt = Fe(qt, 1, "menu round svelte-zne36e", null, Gt, { open: n(te) === "more" }), ce(qt, "aria-expanded", n(te) === "more");
      }), X("click", Ye, () => R()(!p())), X("click", qt, (be) => He("more", be)), y(K, he);
    };
    J(Ae, (K) => {
      v() ? K(Ee) : K(rt, -1);
    });
  }
  sn(W, (K) => on?.(K));
  var lt = g(W, 2);
  {
    var Qe = (K) => {
      ns(K, {
        label: "Sort",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (he, Ge) => {
          var Be = Bg(), Je = Ke(Be);
          ht(Je, 23, () => n(Me), (qe) => qe.value, (qe, Ye, ut) => {
            var gt = Dg();
            let dt;
            var _t = f(gt), Bt = f(_t);
            I(() => {
              dt = Fe(gt, 1, "item svelte-zne36e", null, dt, {
                pair: n(ut) > 0 && n(ut) % 2 === 0,
                on: n(Ye).value === o()
              }), ce(gt, "aria-checked", n(Ye).value === o()), ce(gt, "data-current", n(Ye).value === o()), N(Bt, n(Ye).label);
            }), X("click", gt, () => {
              m()(n(Ye).value), nt();
            }), y(qe, gt);
          });
          var De = g(Je, 2);
          {
            var ze = (qe) => {
              var Ye = jg(), ut = g(f(Ye), 2);
              ht(ut, 21, () => xl, (gt) => gt.value, (gt, dt) => {
                var _t = Fg();
                let Bt;
                var Zt = f(_t);
                I(() => {
                  Bt = Fe(_t, 1, "segment", null, Bt, { on: n(dt).value === l() }), ce(_t, "aria-checked", n(dt).value === l()), N(Zt, n(dt).label);
                }), X("click", _t, () => A()(n(dt).value)), y(gt, _t);
              }), y(qe, Ye);
            };
            J(De, (qe) => {
              l() !== null && qe(ze);
            });
          }
          y(he, Be);
        },
        $$slots: { default: !0 }
      });
    }, H = (K) => {
      ns(K, {
        label: "Style",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (he, Ge) => {
          nu(he, {
            get groups() {
              return k();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, me = (K) => {
      ns(K, {
        label: "Filters",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (he, Ge) => {
          $c(he, {
            get dimensions() {
              return n(oe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return _();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Re = (K) => {
      ns(K, {
        label: "Stacks",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (he, Ge) => {
          {
            let Be = /* @__PURE__ */ j(() => r()?.stacking), Je = /* @__PURE__ */ j(() => !h() && c() !== null && c() === u());
            au(he, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Be);
              },
              get selected() {
                return x();
              },
              get none() {
                return n(Je);
              },
              get onstack() {
                return L();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ae = (K) => {
      ns(K, {
        label: "More",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (he, Ge) => {
          var Be = Yg(), Je = f(Be);
          {
            var De = (qe) => {
              var Ye = qg();
              X("click", Ye, () => le()()), y(qe, Ye);
            }, ze = (qe) => {
              var Ye = Hg(), ut = Ke(Ye), gt = g(ut, 2), dt = g(gt, 2);
              X("click", ut, () => location.assign("/add")), X("click", gt, () => location.assign("/people")), X("click", dt, () => de()()), y(qe, Ye);
            };
            J(Je, (qe) => {
              le() ? qe(De) : qe(ze, -1);
            });
          }
          y(he, Be);
        },
        $$slots: { default: !0 }
      });
    };
    J(lt, (K) => {
      n(te) === "sort" ? K(Qe) : n(te) === "mix" && k() ? K(H, 1) : n(te) === "filters" ? K(me, 2) : n(te) === "stacks" ? K(Re, 3) : n(te) === "more" && K(ae, 4);
    });
  }
  Mn(ct, (K) => w(Q, K), () => n(Q));
  var _e = g(ct, 2);
  {
    var pe = (K) => {
      var he = Xg(), Ge = f(he);
      {
        var Be = (De) => {
          var ze = Wg(), qe = Ke(ze), Ye = f(qe), ut = f(Ye), gt = g(Ye, 2), dt = f(gt), _t = g(gt, 2);
          {
            var Bt = (Pe) => {
              var Ue = Ug(), bt = g(Ke(Ue), 2), Kt = f(bt), ye = g(bt, 2), Yt = f(ye);
              I(
                (Jt) => {
                  N(Kt, Jt), N(Yt, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(x().stacks)]
              ), y(Pe, Ue);
            };
            J(_t, (Pe) => {
              x().stacks && Pe(Bt);
            });
          }
          var Zt = g(qe, 2);
          {
            var qt = (Pe) => {
              var Ue = Kg();
              I(() => Ue.disabled = B()), X("click", Ue, () => G()()), y(Pe, Ue);
            };
            J(Zt, (Pe) => {
              G() && Pe(qt);
            });
          }
          var Gt = g(Zt, 2), be = g(Gt, 2);
          I(
            (Pe) => {
              N(ut, Pe), N(dt, x().photos === 1 ? "photo" : "photos");
            },
            [() => vt(x().photos)]
          ), X("click", Gt, () => F()()), X("click", be, () => z()()), y(De, ze);
        }, Je = (De) => {
          var ze = Gg(), qe = g(Ke(ze), 2);
          X("click", qe, () => R()(!1)), y(De, ze);
        };
        J(Ge, (De) => {
          x().photos ? De(Be) : De(Je, -1);
        });
      }
      sn(he, (De) => on?.(De)), da(1, he, () => to, () => ({ duration: 180 })), da(2, he, () => to, () => ({ duration: 120 })), y(K, he);
    };
    J(_e, (K) => {
      p() && !v() && K(pe);
    });
  }
  I(
    (K) => {
      Ce = Fe(yt, 1, "glass lifts tally svelte-zne36e", null, Ce, { paired: i().on, loading: h() }), ce(yt, "aria-busy", h()), N(tt, K), N(Ze, n(fe) === 1 ? "photo" : "photos"), ne = Fe(W, 1, "glass lifts bar svelte-zne36e", null, ne, { chipped: n(ve) });
    },
    [() => n(fe) === null ? "…" : vt(n(fe))]
  ), Qa(It, "clientWidth", (K) => w(ke, K)), y(e, ot), Mt();
}
zt(["click"]);
function Jg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Qg(e, { delay: t = 0, duration: a = 400, easing: r = Jg, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), h = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * h}px;padding-${u[1]}: ${k * v}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * _}px;border-${u[1]}-width: ${k * m}px;min-${i}: 0`
  };
}
var $g = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function ps(e, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = $g(), s = f(r);
  I(() => ce(s, "d", a[t.name])), y(e, r);
}
var ep = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function as(e, t) {
  St(t, !0);
  let a = ee(t, "slim", 3, !1), r = /* @__PURE__ */ $(null);
  mn(() => n(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (h) => {
        const v = (1 - h) ** 3;
        return `opacity: ${Math.min(1, h * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = ep();
  let l;
  var i = f(o);
  xs(i, () => t.children), Mn(o, (c) => w(r, c), () => n(r)), sn(o, (c) => on?.(c)), I(() => {
    l = Fe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ce(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    Ml?.apply(this, c);
  }), da(1, o, () => s, () => ({ duration: 240 })), da(2, o, () => s, () => ({ duration: 120 })), y(e, o), Mt();
}
zt(["keydown"]);
var tp = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function np(e, t) {
  St(t, !0);
  let a = /* @__PURE__ */ $(!1);
  const r = /* @__PURE__ */ j(() => cu(t.size) / 100);
  function s(_) {
    const m = ds(t.size, _);
    m !== null && t.onzoom(m);
  }
  function o(_) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    m && (_.preventDefault(), _.stopPropagation(), s(m));
  }
  var l = tp();
  let i, c;
  var u = f(l), d = f(u);
  ps(d, { name: "smaller" });
  var h = g(u, 2), v = g(f(h), 4), p = g(h, 2), x = f(p);
  ps(x, { name: "larger" }), I(
    (_, m) => {
      i = Fe(l, 1, "zoom svelte-ta6yz", null, i, { held: n(a) }), c = Dt(l, "", c, { "--at": n(r) }), u.disabled = _, ce(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), Pa(v, n(r) * 100), p.disabled = m;
    },
    [
      () => ds(t.size, -1) === null,
      () => ds(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", v, (_) => t.onzoom(uu(_.currentTarget.valueAsNumber))), X("keydown", v, o), X("pointerdown", v, () => w(a, !0)), X("pointerup", v, () => w(a, !1)), At("pointercancel", v, () => w(a, !1)), X("change", v, () => w(a, !1)), X("click", p, () => s(1)), y(e, l), Mt();
}
zt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const xr = (e, t = Lt, a = Lt, r = Lt, s) => {
  let o = /* @__PURE__ */ _s(() => ul(s?.(), !1));
  var l = sp(), i = f(l);
  ps(i, {
    get name() {
      return t();
    }
  }), I(() => {
    ce(l, "aria-label", a()), l.disabled = n(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(e, l);
}, di = (e, t = Lt, a = Lt, r = Lt, s = Lt) => {
  var o = ip();
  ht(o, 21, a, (l) => l.value, (l, i) => {
    var c = lp();
    let u;
    var d = f(c);
    I(() => {
      u = Fe(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === r() }), ce(c, "aria-checked", n(i).value === r()), N(d, n(i).label);
    }), X("click", c, () => s()(n(i).value)), y(l, c);
  }), I(() => ce(o, "aria-label", t())), y(e, o);
};
var ap = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), rp = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), sp = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), op = /* @__PURE__ */ M("<!> <!> <!>", 1), lp = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), ip = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), cp = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), up = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), dp = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), fp = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), vp = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), hp = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), gp = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), pp = /* @__PURE__ */ M('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), mp = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), _p = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), bp = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), wp = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), yp = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), xp = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), kp = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), Sp = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Mp = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Ep = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), Tp = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), Ap = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Rp(e, t) {
  St(t, !0);
  const a = (ae, _e = Lt, pe = Lt, K = Lt, he) => {
    let Ge = /* @__PURE__ */ _s(() => ul(he?.(), 0));
    var Be = rp();
    let Je;
    var De = f(Be);
    ps(De, {
      get name() {
        return pe();
      }
    });
    var ze = g(De, 2);
    {
      var qe = (Ye) => {
        var ut = ap(), gt = f(ut);
        I(() => N(gt, n(Ge))), y(Ye, ut);
      };
      J(ze, (Ye) => {
        n(Ge) && Ye(qe);
      });
    }
    I(() => {
      Je = Fe(Be, 1, "tool svelte-cmxzsd", null, Je, { on: n(le) === _e() }), ce(Be, "aria-label", K()), ce(Be, "aria-expanded", n(le) === _e());
    }), X("click", Be, (Ye) => He(_e(), Ye)), y(ae, Be);
  }, r = (ae) => {
    var _e = op(), pe = Ke(_e);
    a(pe, () => "stacks", () => "stacks", () => "Stacks");
    var K = g(pe, 2);
    a(K, () => "zoom", () => "zoom", () => "Zoom");
    var he = g(K, 2);
    xr(he, () => n(se) === "dark" ? "sun" : "moon", () => n(se) === "dark" ? "White background" : "Black background", () => () => w(se, Tl(n(se) === "dark" ? "light" : "dark"), !0)), y(ae, _e);
  };
  let s = ee(t, "facets", 3, null), o = ee(t, "filters", 19, () => ({})), l = ee(t, "sort", 3, "newest"), i = ee(t, "dates", 3, null), c = ee(t, "stacking", 19, () => ({ on: !1, level: null })), u = ee(t, "total", 3, null), d = ee(t, "tiles", 3, null), h = ee(t, "stacked", 3, null), v = ee(t, "loading", 3, !1), p = ee(t, "day", 3, null), x = ee(t, "selecting", 3, !1), _ = ee(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ee(t, "onfilter", 3, () => {
  }), k = ee(t, "onsort", 3, () => {
  }), S = ee(t, "mixes", 3, null), T = ee(t, "mix", 19, () => ({})), A = ee(t, "onmix", 3, () => {
  }), L = ee(t, "ondates", 3, () => {
  }), C = ee(t, "onstack", 3, () => {
  }), U = ee(t, "onzoom", 3, () => {
  }), q = ee(t, "onclear", 3, () => {
  }), D = ee(t, "onday", 3, () => {
  }), R = ee(t, "onleaveday", 3, () => {
  }), F = ee(t, "onselecting", 3, () => {
  }), z = ee(t, "oncopy", 3, () => {
  }), G = ee(t, "onstackthese", 3, null), B = ee(t, "fixing", 3, !1), de = ee(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), le = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), te = /* @__PURE__ */ $(0), Q = null, ke = /* @__PURE__ */ $(null), se = /* @__PURE__ */ $(Tt(El())), fe = /* @__PURE__ */ $(
    !1
    // the corner's icon has opened into its words
  );
  const re = /* @__PURE__ */ j(() => d() ?? u()), oe = /* @__PURE__ */ j(() => c().on ? h() ?? 0 : 0), Me = /* @__PURE__ */ j(() => Jc(s(), o())), Oe = /* @__PURE__ */ j(() => Qc(n(Me), o())), we = /* @__PURE__ */ j(() => x() && !p()), Se = (ae, _e) => `${vt(ae)} ${ae === 1 ? _e : _e + "s"}`, Ne = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, We = /* @__PURE__ */ j(() => s()?.sorts ?? []), ve = /* @__PURE__ */ j(() => n(We).flatMap((ae, _e) => _e % 2 ? [] : [
    {
      name: Ne[ae.value] ?? ae.label,
      ways: n(We).slice(_e, _e + 2)
    }
  ])), Te = /* @__PURE__ */ j(() => n(ve).find(({ ways: ae }) => ae.some((_e) => _e.value === l()))), V = /* @__PURE__ */ j(() => n(We).find((ae) => ae.value === l())?.label ?? "");
  function ie(ae) {
    m()(ae.dimension, o()[ae.dimension].filter((_e) => _e !== ae.value));
  }
  function He(ae, _e) {
    Q = _e.currentTarget;
    const { left: pe, width: K } = Q.getBoundingClientRect();
    w(te, pe + K / 2), w(le, n(le) === ae ? "" : ae, !0);
  }
  function nt(ae) {
    ae.key !== "Escape" || !n(le) || (w(le, ""), Q?.focus({ preventScroll: !0 }));
  }
  function et() {
    n(fe) && de()(), w(fe, !n(fe));
  }
  Pt(() => {
    if (!n(fe)) return;
    const ae = setTimeout(() => w(fe, !1), 5e3);
    return () => clearTimeout(ae);
  });
  function Ie(ae) {
    ae.target.closest(".out") || w(fe, !1), !(!n(le) || ae.target.closest(".popover, .pill")) && (ae.preventDefault(), ae.stopPropagation(), w(le, ""));
  }
  Pt(() => {
    p()?.day, n(we), w(le, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", n(le) ? "hidden" : "visible"));
  const at = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const ae = document.documentElement.style, _e = new ResizeObserver(() => ae.setProperty("--header-h", `calc(${n(ke).offsetHeight}px - var(--header-top))`));
    _e.observe(n(ke));
    for (const [pe, K] of Object.entries(at)) ae.setProperty(pe, K);
    return () => {
      _e.disconnect();
      for (const pe in at) ae.removeProperty(pe);
    };
  });
  var ot = Ap();
  At("keydown", nn, nt), At("click", nn, Ie, !0);
  var ct = Ke(ot), it = f(ct);
  let yt;
  var Ce = f(it), $e = g(it, 2), je = f($e), tt = g($e, 2);
  {
    var Xe = (ae) => {
      var _e = cp();
      let pe;
      var K = f(_e);
      ps(K, { name: "out" }), I(() => {
        pe = Fe(_e, 1, "out svelte-cmxzsd", null, pe, { open: n(fe) }), ce(_e, "aria-expanded", n(fe));
      }), X("click", _e, et), y(ae, _e);
    };
    J(tt, (ae) => {
      de() && !p() && ae(Xe);
    });
  }
  var Ze = g(tt, 2);
  {
    var mt = (ae) => {
      var _e = dp();
      ht(_e, 21, () => n(Oe), (pe) => pe.dimension + " " + pe.value, (pe, K) => {
        var he = up(), Ge = f(he), Be = f(Ge);
        I(() => {
          ce(he, "aria-label", `Remove ${n(K).title ?? ""}: ${n(K).label ?? ""}`), N(Be, n(K).label);
        }), X("click", he, () => ie(n(K))), y(pe, he);
      }), y(ae, _e);
    };
    J(Ze, (ae) => {
      n(Oe).length && !p() && ae(mt);
    });
  }
  Mn(ct, (ae) => w(ke, ae), () => n(ke));
  var Ct = g(ct, 2);
  let It;
  var W = f(Ct);
  {
    var ne = (ae) => {
      var _e = mp(), pe = Ke(_e);
      xr(pe, () => "close", () => "Stop selecting", () => () => F()(!1));
      var K = g(pe, 2), he = f(K);
      {
        var Ge = (ze) => {
          var qe = vp(), Ye = Ke(qe), ut = f(Ye), gt = g(Ye, 2);
          {
            var dt = (_t) => {
              var Bt = fp(), Zt = f(Bt);
              I((qt) => N(Zt, qt), [() => Se(_().stacks, "stack")]), y(_t, Bt);
            };
            J(gt, (_t) => {
              _().stacks && _t(dt);
            });
          }
          I((_t) => N(ut, _t), [() => Se(_().photos, "photo")]), y(ze, qe);
        }, Be = (ze) => {
          var qe = hp();
          y(ze, qe);
        };
        J(he, (ze) => {
          _().photos ? ze(Ge) : ze(Be, -1);
        });
      }
      var Je = g(K, 2);
      {
        var De = (ze) => {
          var qe = pp(), Ye = Ke(qe), ut = g(Ye, 2);
          {
            var gt = (dt) => {
              var _t = gp();
              I(() => _t.disabled = B()), X("click", _t, () => G()()), y(dt, _t);
            };
            J(ut, (dt) => {
              G() && dt(gt);
            });
          }
          X("click", Ye, () => z()()), y(ze, qe);
        };
        J(Je, (ze) => {
          _().photos && ze(De);
        });
      }
      y(ae, _e);
    }, Ae = (ae) => {
      var _e = _p(), pe = Ke(_e);
      xr(pe, () => "close", () => "Back to all photos", () => () => R()());
      var K = g(pe, 2);
      xr(K, () => "back", () => "Previous day", () => () => D()(p().previous), () => !p().previous);
      var he = g(K, 2);
      xr(he, () => "next", () => "Next day", () => () => D()(p().next), () => !p().next);
      var Ge = g(he, 2);
      r(Ge), y(ae, _e);
    }, Ee = (ae) => {
      var _e = bp(), pe = Ke(_e);
      a(pe, () => "filters", () => "filter", () => "Filters", () => n(Oe).length);
      var K = g(pe, 2);
      a(K, () => "sort", () => "sort", () => "Sort");
      var he = g(K, 2);
      {
        var Ge = (De) => {
          a(De, () => "mix", () => "mix", () => "Style");
        };
        J(he, (De) => {
          S() && De(Ge);
        });
      }
      var Be = g(he, 2);
      r(Be);
      var Je = g(Be, 2);
      xr(Je, () => "select", () => "Select", () => () => F()(!0)), y(ae, _e);
    };
    J(W, (ae) => {
      n(we) ? ae(ne) : p() ? ae(Ae, 1) : ae(Ee, -1);
    });
  }
  sn(Ct, (ae) => on?.(ae));
  var rt = g(Ct, 2);
  {
    var lt = (ae) => {
      as(ae, {
        label: "Filters",
        get from() {
          return n(te);
        },
        children: (_e, pe) => {
          var K = yp(), he = Ke(K), Ge = g(f(he), 2);
          {
            var Be = (ze) => {
              var qe = wp(), Ye = Ke(qe), ut = f(Ye), gt = g(Ye, 2);
              I((dt) => N(ut, dt), [
                () => n(re) === null ? "" : Se(n(re), "photo")
              ]), X("click", gt, () => q()()), y(ze, qe);
            };
            J(Ge, (ze) => {
              n(Oe).length && ze(Be);
            });
          }
          var Je = g(he, 2), De = f(Je);
          $c(De, {
            get dimensions() {
              return n(Me);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), y(_e, K);
        },
        $$slots: { default: !0 }
      });
    }, Qe = (ae) => {
      as(ae, {
        label: "Sort",
        get from() {
          return n(te);
        },
        children: (_e, pe) => {
          var K = Mp(), he = g(Ke(K), 2), Ge = f(he);
          ht(Ge, 21, () => n(ve), (qe) => qe.name, (qe, Ye) => {
            var ut = xp();
            let gt;
            var dt = f(ut), _t = f(dt);
            I(() => {
              gt = Fe(ut, 1, "item svelte-cmxzsd", null, gt, { on: n(Ye) === n(Te) }), ce(ut, "aria-checked", n(Ye) === n(Te)), N(_t, n(Ye).name);
            }), X("click", ut, () => n(Ye) !== n(Te) && k()(n(Ye).ways[0].value)), y(qe, ut);
          });
          var Be = g(Ge, 2);
          {
            var Je = (qe) => {
              var Ye = kp(), ut = f(Ye);
              di(ut, () => "Order", () => n(Te).ways, l, k), y(qe, Ye);
            };
            J(Be, (qe) => {
              n(Te) && qe(Je);
            });
          }
          var De = g(Be, 2);
          {
            var ze = (qe) => {
              var Ye = Sp(), ut = g(f(Ye), 2);
              di(ut, () => "Dates", () => xl, i, L), da(3, Ye, () => Qg, () => ({ duration: 200 })), y(qe, Ye);
            };
            J(De, (qe) => {
              i() !== null && qe(ze);
            });
          }
          y(_e, K);
        },
        $$slots: { default: !0 }
      });
    }, H = (ae) => {
      as(ae, {
        label: "Style",
        get from() {
          return n(te);
        },
        children: (_e, pe) => {
          var K = Ep(), he = f(K);
          nu(he, {
            get groups() {
              return S();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return A();
            }
          }), y(_e, K);
        },
        $$slots: { default: !0 }
      });
    }, me = (ae) => {
      as(ae, {
        label: "Stacks",
        get from() {
          return n(te);
        },
        children: (_e, pe) => {
          var K = Tp(), he = f(K);
          {
            let Ge = /* @__PURE__ */ j(() => s()?.stacking), Be = /* @__PURE__ */ j(() => !v() && u() !== null && u() === d());
            au(he, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ge);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Be);
              },
              get onstack() {
                return C();
              }
            });
          }
          y(_e, K);
        },
        $$slots: { default: !0 }
      });
    }, Re = (ae) => {
      as(ae, {
        label: "Zoom",
        get from() {
          return n(te);
        },
        slim: !0,
        children: (_e, pe) => {
          np(_e, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return U();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    J(rt, (ae) => {
      n(le) === "filters" ? ae(lt) : n(le) === "sort" ? ae(Qe, 1) : n(le) === "mix" && S() ? ae(H, 2) : n(le) === "stacks" ? ae(me, 3) : n(le) === "zoom" && ae(Re, 4);
    });
  }
  I(
    (ae, _e) => {
      ce(it, "aria-busy", v()), yt = Fe(it, 1, "svelte-cmxzsd", null, yt, { loading: v() }), N(Ce, ae), N(je, _e), It = Fe(Ct, 1, "glass pill svelte-cmxzsd", null, It, { picking: n(we) });
    },
    [
      () => p() ? Oa(p().day, "short") : n(re) === null ? "Photos" : Se(n(re), "photo"),
      () => [
        p() ? n(re) !== null && Se(n(re), "photo") : n(V),
        n(oe) > 0 && Se(n(oe), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(e, ot), Mt();
}
zt(["click"]);
const Pp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], fi = "That photo is no longer in the library.", vi = "The file for that photo is not where it should be.", zp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": fi,
  "/api/reveal 404": fi,
  "/api/reveal 403": vi,
  "/api/reveal 409": vi
};
function Cp(e, t = !1) {
  const a = String(e), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Pp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: zp[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Lp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Op(e, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (C) => Math.sqrt(C) * 120, easing: l = Lp } = r, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = Np(e), v = e.clientWidth / a.width / h, p = e.clientHeight / a.height / h, x = t.left + t.width * u, _ = t.top + t.height * d, m = a.left + a.width * u, k = a.top + a.height * d, S = (x - m) * v, T = (_ - k) * p, A = t.width / a.width, L = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + T * T)) : o,
    easing: l,
    css: (C, U) => {
      var q = U * S, D = U * T, R = C + U * A, F = C + U * L;
      return `transform: ${c} translate(${q}px, ${D}px) scale(${R}, ${F});`;
    }
  };
}
function Np(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
function Ip(e) {
  const t = e.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: e.flatMap((a) => a.shas), stack: t.key };
}
function Dp(e, t) {
  const a = e.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Fp(e) {
  return { action: "remove", photos: [e.s] };
}
function jp(e, t = []) {
  return { action: "reset", photos: [...e.map((a) => a.s), ...t] };
}
function Bp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const qp = 25;
function hi(e, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = _o(o) * a;
    s + rn + l > t && (r.push([]), s = -rn), r.at(-1).push(l), s += rn + l;
  }
  return r;
}
function gi(e, t, a) {
  if (!e.length || t <= 0 || a <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...e.map(_o)));
  const o = (d) => {
    const h = hi(e, t, d).length;
    return h * d + rn * (h - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < qp && r < s; d++) {
    const h = (r + s) / 2;
    o(h) ? r = h : s = h;
  }
  const l = hi(e, t, r), i = (d) => d.reduce((h, v) => h + v, 0) + rn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - rn * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((p) => {
      const x = {
        x: Math.round(v),
        y: Math.round(u + h * (r + rn)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return v += p + rn, x;
    });
  });
}
function pi(e, t) {
  if (!e || !t.w || !t.h) return null;
  const a = e.x + e.w / 2 - (t.x + t.w / 2), r = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Hp(e, t) {
  if (!t || e.length < 2) return -1;
  const a = e.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, e.length - 1);
}
const Lo = (e) => {
  var t = Yp();
  y(e, t);
};
var Yp = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Up = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Kp = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Wp = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Gp = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Xp = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Vp = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Zp = /* @__PURE__ */ M("<div><!> <!></div>"), Jp = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Qp = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), $p = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), e1 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), t1 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), n1 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function a1(e, t) {
  St(t, !0);
  const a = (be, Pe = Lt, Ue = Lt) => {
    var bt = Up(), Kt = Ke(bt), ye = g(Kt, 2);
    let Yt;
    I(
      (Jt, yn, na) => {
        ce(Kt, "src", Jt), ce(ye, "src", yn), ce(ye, "decoding", n(Q) >= 0 ? "sync" : "async"), Yt = Fe(ye, 1, "svelte-5g1i2z", null, Yt, na);
      },
      [
        () => ao(Pe().s),
        () => ro(Pe().s, Math.max(Ue().w, Ue().h) * devicePixelRatio),
        () => ({ loaded: n(G).has(Pe().id) })
      ]
    ), At("load", ye, () => w(G, new Set(n(G)).add(Pe().id), !0)), y(be, bt);
  };
  let r = ee(t, "frames", 19, () => []), s = ee(t, "cover", 3, null), o = ee(t, "origin", 3, null), l = ee(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ee(t, "caption", 3, async () => null), c = ee(t, "onsameday", 3, null), u = ee(t, "name", 3, null), d = ee(t, "onfix", 3, () => {
  }), h = ee(t, "fixing", 3, !1), v = ee(t, "still", 3, !1), p = ee(t, "back", 3, !1), x = ee(t, "forward", 3, !1), _ = ee(t, "onstep", 3, () => {
  }), m = ee(t, "onreveal", 3, null), k = ee(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ $(Tt(document.documentElement.clientWidth)), T = /* @__PURE__ */ $(Tt(document.documentElement.clientHeight));
  const A = 84, L = 44, C = /* @__PURE__ */ j(() => n(S) < 640), U = /* @__PURE__ */ j(() => n(C) ? 64 : 28), q = /* @__PURE__ */ j(() => n(C) ? 12 : 72), D = /* @__PURE__ */ j(() => r().length > 1), R = /* @__PURE__ */ j(() => n(D) ? `${r().length} photos in this stack` : "One photo"), F = /* @__PURE__ */ j(() => r().findIndex((be) => be.id === s()));
  let z = /* @__PURE__ */ $(null), G = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Set()));
  const B = /* @__PURE__ */ j(() => Math.max(0, n(S) - n(q) * 2)), de = /* @__PURE__ */ j(() => Math.max(0, n(T) - n(U) - A)), le = /* @__PURE__ */ j(() => gi(r(), n(B), n(de)));
  let te = /* @__PURE__ */ $(null);
  const Q = /* @__PURE__ */ j(() => Hp(r(), n(te))), ke = /* @__PURE__ */ j(() => n(le).map((be, Pe) => Pe === n(Q) ? gi([r()[Pe]], n(B), n(de))[0] : be)), se = /* @__PURE__ */ j(() => n(Q) >= 0 ? `${n(Q) + 1} of ${r().length}` : `${r().length} photos`), fe = /* @__PURE__ */ j(() => r()[n(Q) >= 0 ? n(Q) : Math.max(0, n(F))]);
  function re(be, Pe, Ue) {
    const bt = be.id === s() || Ue === n(Q) ? o() : l().get(be.id);
    return bt ? pi(
      {
        x: bt.left - n(q),
        y: bt.top - n(Me) - n(U),
        w: bt.width,
        h: bt.height
      },
      Pe
    ) : null;
  }
  let oe = window.scrollY, Me = /* @__PURE__ */ $(0);
  Pt(() => {
    o(), oe = window.scrollY;
  });
  let Oe = /* @__PURE__ */ $(null);
  const we = /* @__PURE__ */ j(() => n(fe)?.id);
  Pt(() => {
    const be = n(we);
    let Pe = !0;
    const Ue = setTimeout(
      async () => {
        const bt = await i()(be);
        Pe && w(Oe, bt, !0);
      },
      90
    );
    return () => {
      Pe = !1, clearTimeout(Ue);
    };
  });
  const Se = 220, Ne = 110, We = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ve = /* @__PURE__ */ $(null), Te = null, V = 0;
  const ie = (be) => n(z)?.querySelectorAll(".frame")[be];
  function He() {
    Te?.cancel(), Te = null, w(ve, null);
  }
  async function nt(be, Pe) {
    const Ue = n(z).querySelector(".frames").getBoundingClientRect(), bt = ie(be).getBoundingClientRect();
    if (He(), w(te, Pe, !0), We() || (w(ve, r()[be].id, !0), await Ja(), !n(
      z
      // closed meanwhile
    ))) return;
    const Kt = {
      x: bt.left - Ue.left,
      y: bt.top - Ue.top,
      w: bt.width,
      h: bt.height
    }, ye = ie(be)?.animate({ transform: [pi(Kt, n(ke)[be]) ?? "none", "none"] }, {
      duration: Se,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!ye) return He();
    Te = ye, ye.onfinish = () => Te === ye && He();
  }
  let et = !1;
  function Ie(be, Pe) {
    n(je) || (et = Pe, nt(be, { id: r()[be].id, at: be }), n(z).focus({ preventScroll: !0 }));
  }
  async function at() {
    const be = n(Q);
    await nt(be, null), et && n(z) && ie(be)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(be) {
    const Pe = n(Q) + be;
    Pe < 0 || Pe >= r().length || (He(), w(te, { id: r()[Pe].id, at: Pe }, !0));
  }
  Pt(() => {
    n(Q), r().length < 2 && w(te, null), Ja().then(() => {
      document.activeElement === document.body && n(z)?.focus({ preventScroll: !0 });
    });
  });
  const ct = 1600;
  let it = /* @__PURE__ */ $(!1), yt = 0;
  function Ce() {
    w(it, !1), clearTimeout(yt), yt = setTimeout(() => w(it, !0), ct);
  }
  const $e = 220;
  let je = /* @__PURE__ */ $(!1), tt = 0;
  function Xe() {
    n(je) || (He(), w(Me, window.scrollY - oe), w(je, !0), tt = setTimeout(k(), $e));
  }
  function Ze(be, Pe = !1) {
    if (n(je)) return;
    if (n(Q) < 0) {
      _()(be, Pe);
      return;
    }
    const Ue = performance.now();
    Pe && Ue - V < Ne || (V = Ue, ot(be));
  }
  function mt(be) {
    const Pe = [...n(z).querySelectorAll("button:not(:disabled)")].filter((Kt) => Kt.checkVisibility({ visibilityProperty: !0 })), Ue = Pe.indexOf(document.activeElement), bt = Ue >= 0 || document.activeElement === n(z);
    (be.shiftKey ? Ue > 0 : bt && Ue < Pe.length - 1) || (be.preventDefault(), Pe.at(be.shiftKey ? -1 : 0)?.focus());
  }
  function Ct(be) {
    if (!(be.altKey || be.ctrlKey || be.metaKey)) {
      if (be.key === "Tab") {
        mt(be);
        return;
      }
      if (be.key === "Escape") {
        n(Q) >= 0 && !n(je) ? at() : Xe();
        return;
      }
      if ((be.key === "Enter" || be.key === " ") && be.target === n(z)) {
        if (be.preventDefault(), be.repeat || !n(D)) return;
        n(Q) >= 0 ? at() : Ie(Math.max(0, n(F)), !1);
        return;
      }
      be.key !== "ArrowLeft" && be.key !== "ArrowRight" || (be.preventDefault(), Ze(be.key === "ArrowLeft" ? -1 : 1, be.repeat));
    }
  }
  function It(be) {
    be.button !== 0 || !n(z).contains(be.target) || be.target.closest(".frame, .lane, .actions") || Xe();
  }
  mn(() => (n(z)?.focus(), Ce(), () => {
    Te?.cancel(), clearTimeout(yt), clearTimeout(tt);
  }));
  var W = n1();
  At("keydown", nn, Ct), At("pointerdown", nn, It), At("pointermove", nn, Ce);
  let ne;
  Dt(W, "", {}, { "--leave": "220ms" });
  var Ae = f(W);
  let Ee, rt;
  ht(Ae, 31, r, (be) => be.id, (be, Pe, Ue) => {
    var bt = Zp();
    let Kt, ye;
    var Yt = f(bt);
    {
      var Jt = (_n) => {
        var bn = Kp(), In = f(bn);
        a(In, () => n(Pe), () => n(ke)[n(Ue)]), I(() => ce(bn, "aria-label", n(Ue) === n(Q) ? "Back to the whole stack" : `Enlarge photo ${n(Ue) + 1} of ${r().length}${n(Ue) === n(F) ? ", the cover" : ""}`)), X("click", bn, (Ba) => n(Ue) === n(Q) ? at() : Ie(n(Ue), Ba.detail === 0)), y(_n, bn);
      }, yn = (_n) => {
        var bn = Wp(), In = f(bn);
        a(In, () => n(Pe), () => n(ke)[n(Ue)]), y(_n, bn);
      };
      J(Yt, (_n) => {
        n(D) ? _n(Jt) : _n(yn, -1);
      });
    }
    var na = g(Yt, 2);
    {
      var Yn = (_n) => {
        var bn = Vp();
        let In;
        var Ba = f(bn);
        {
          var qa = (fa) => {
            var aa = Gp(), Un = f(aa);
            Lo(Un), y(fa, aa);
          }, $a = (fa) => {
            var aa = Xp(), Un = f(aa);
            Lo(Un), X("click", aa, () => d()("cover", n(Pe))), y(fa, aa);
          };
          J(Ba, (fa) => {
            n(Ue) === n(F) ? fa(qa) : fa($a, -1);
          });
        }
        var Hr = g(Ba, 2);
        I(() => In = Fe(bn, 1, "tools svelte-5g1i2z", null, In, {
          small: n(ke)[n(Ue)].w < 264,
          tiny: n(ke)[n(Ue)].w < 130
        })), X("click", Hr, () => d()("remove", n(Pe))), y(_n, bn);
      };
      J(na, (_n) => {
        n(D) && u() && _n(Yn);
      });
    }
    I(
      (_n, bn) => {
        Kt = Fe(bt, 1, "frame svelte-5g1i2z", null, Kt, _n), ye = Dt(bt, "", ye, bn);
      },
      [
        () => ({
          cover: n(Ue) === n(F),
          large: n(Ue) === n(Q),
          top: n(Pe).id === n(ve),
          flies: n(Ue) === n(F) || l().has(n(Pe).id) || n(je) && n(Ue) === n(Q)
        }),
        () => ({
          left: `${n(ke)[n(Ue)].x ?? ""}px`,
          top: `${n(ke)[n(Ue)].y ?? ""}px`,
          width: `${n(ke)[n(Ue)].w ?? ""}px`,
          height: `${n(ke)[n(Ue)].h ?? ""}px`,
          "--flight": re(n(Pe), n(ke)[n(Ue)], n(Ue))
        })
      ]
    ), tf(bt, () => Op, () => ({ duration: n(Q) >= 0 || We() ? 0 : 220 })), y(be, bt);
  });
  var lt = g(Ae, 2);
  let Qe;
  var H = f(lt);
  {
    var me = (be) => {
      var Pe = Jp(), Ue = f(Pe);
      I(() => N(Ue, n(se))), y(be, Pe);
    };
    J(H, (be) => {
      n(D) && be(me);
    });
  }
  var Re = g(H, 2), ae = f(Re), _e = g(Re, 2);
  {
    var pe = (be) => {
      var Pe = Qp(), Ue = Ke(Pe);
      let bt;
      var Kt = f(Ue);
      Lo(Kt);
      var ye = g(Kt, 1, !0), Yt = g(Ue, 2), Jt = f(Yt);
      I(() => {
        bt = Fe(Ue, 1, "crown svelte-5g1i2z", null, bt, { on: n(Q) === n(F) }), ce(Ue, "aria-disabled", n(Q) === n(F)), N(ye, n(Q) === n(F) ? "Cover" : "Make cover"), N(Jt, n(C) ? "Take out" : "Take out of stack");
      }), X("click", Ue, () => n(Q) !== n(F) && d()("cover", n(fe))), X("click", Yt, () => d()("remove", n(fe))), y(be, Pe);
    }, K = (be) => {
      var Pe = $p(), Ue = g(f(Pe)), bt = f(Ue);
      I(
        (Kt) => {
          Pe.disabled = !n(Oe)?.day, N(bt, Kt);
        },
        [() => n(Oe)?.day ? vt(n(Oe).count) : ""]
      ), X("click", Pe, () => c()(s())), y(be, Pe);
    };
    J(_e, (be) => {
      n(Q) >= 0 && u() ? be(pe) : c() && be(K, 1);
    });
  }
  var he = g(_e, 2);
  {
    var Ge = (be) => {
      var Pe = e1();
      I(() => ce(Pe, "title", n(D) && n(Q) < 0 ? "Show the cover in its folder" : null)), X("click", Pe, () => m()(n(fe))), y(be, Pe);
    };
    J(he, (be) => {
      m() && !(n(C) && n(Q) >= 0) && be(Ge);
    });
  }
  var Be = g(he, 2);
  {
    var Je = (be) => {
      var Pe = t1(), Ue = f(Pe);
      I(() => N(Ue, n(D) ? "Reset stack" : "Put back in stack")), X("click", Pe, () => d()("reset")), y(be, Pe);
    }, De = /* @__PURE__ */ j(() => n(Q) < 0 && u() && (n(D) || Bp(u())));
    J(Be, (be) => {
      n(De) && be(Je);
    });
  }
  sn(lt, (be) => on?.(be));
  var ze = g(lt, 2);
  let qe, Ye;
  var ut = f(ze);
  sn(ut, (be) => on?.(be));
  var gt = g(ze, 2);
  let dt, _t;
  var Bt = f(gt);
  sn(Bt, (be) => on?.(be));
  var Zt = g(gt, 2);
  let qt;
  var Gt = f(Zt);
  sn(Gt, (be) => on?.(be)), Mn(W, (be) => w(z, be), () => n(z)), I(
    (be) => {
      ne = Fe(W, 1, "glass pane svelte-5g1i2z", null, ne, {
        resting: n(it),
        leaving: n(je),
        still: v(),
        fixing: h()
      }), ce(W, "aria-label", n(R)), Ee = Fe(Ae, 1, "frames svelte-5g1i2z", null, Ee, { one: n(Q) >= 0, moving: n(ve) !== null }), rt = Dt(Ae, "", rt, { inset: `${n(U) ?? ""}px ${n(q) ?? ""}px 84px` }), Qe = Fe(lt, 1, "glass actions svelte-5g1i2z", null, Qe, { narrow: n(C) }), N(ae, be), qe = Fe(ze, 1, "lane svelte-5g1i2z", null, qe, { narrow: n(C) }), Ye = Dt(ze, "", Ye, {
        width: "44px",
        left: `${(n(C) ? n(q) : (n(q) - L) / 2) ?? ""}px`
      }), ce(ut, "title", `${n(Q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(ut, "aria-label", n(Q) >= 0 ? "Previous in this stack" : "Previous"), ut.disabled = n(Q) >= 0 ? n(Q) === 0 : !p(), dt = Fe(gt, 1, "lane svelte-5g1i2z", null, dt, { narrow: n(C) }), _t = Dt(gt, "", _t, {
        width: "44px",
        right: `${(n(C) ? n(q) : (n(q) - L) / 2) ?? ""}px`
      }), ce(Bt, "title", `${n(Q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(Bt, "aria-label", n(Q) >= 0 ? "Next in this stack" : "Next"), Bt.disabled = n(Q) >= 0 ? n(Q) === r().length - 1 : !x(), qt = Dt(Zt, "", qt, {
        width: "44px",
        right: `${(n(C) ? n(q) : (n(q) - L) / 2) ?? ""}px`
      }), ce(Gt, "title", n(Q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Oe)?.day ? Oa(n(Oe).day, n(C) ? "short" : "long") : ""
    ]
  ), X("click", ut, () => Ze(-1)), X("click", Bt, () => Ze(1)), X("click", Gt, Xe), Qa(W, "clientWidth", (be) => w(S, be)), Qa(W, "clientHeight", (be) => w(T, be)), y(e, W), Mt();
}
zt(["click"]);
var r1 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), s1 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), o1 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), l1 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function i1(e, t) {
  St(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    w(r, !0), w(s, null);
    try {
      w(a, await jt.probe(), !0);
    } catch (v) {
      w(s, String(v), !0);
    } finally {
      w(r, !1);
    }
  }
  var l = l1(), i = f(l), c = f(i), u = g(i, 2);
  {
    var d = (v) => {
      var p = r1(), x = f(p);
      I(() => N(x, n(s))), y(v, p);
    }, h = (v) => {
      var p = Bn(), x = Ke(p);
      {
        var _ = (k) => {
          var S = s1(), T = f(S);
          I(
            (A) => N(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => n(a).formats.join(" ")]
          ), y(k, S);
        }, m = (k) => {
          var S = o1(), T = f(S), A = f(T), L = g(T, 2), C = f(L);
          I(
            (U) => {
              N(A, U), N(C, n(a).command);
            },
            [() => vt(n(a).worklist)]
          ), y(k, S);
        };
        J(x, (k) => {
          n(a).worklist === 0 ? k(_) : k(m, -1);
        });
      }
      y(v, p);
    };
    J(u, (v) => {
      n(s) ? v(d) : n(a) && v(h, 1);
    });
  }
  I(() => {
    i.disabled = n(r), N(c, n(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), y(e, l), Mt();
}
zt(["click"]);
var c1 = /* @__PURE__ */ M("<button> </button>"), u1 = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), d1 = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), f1 = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), v1 = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), h1 = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), g1 = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), p1 = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), m1 = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), _1 = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function b1(e, t) {
  St(t, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const c = /* @__PURE__ */ j(() => n(r)?.state === "running"), u = /* @__PURE__ */ j(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ j(() => n(r)?.steps.find((oe) => oe.state === "failed"));
  Pt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const oe = await jt.rebuildStatus();
      w(r, oe, !0), w(o, null), oe.state === "done" && oe.started_at !== n(i) && (w(i, oe.started_at, !0), t.oncomplete?.());
    } catch (oe) {
      w(o, String(oe), !0);
    }
  }
  mn(() => {
    h();
  }), Pt(() => {
    if (!n(c)) return;
    const oe = setInterval(h, 700);
    return () => clearInterval(oe);
  });
  async function v() {
    w(s, !0), w(o, null);
    try {
      w(r, await jt.rebuild(), !0);
    } catch (oe) {
      w(o, String(oe), !0);
    }
  }
  var p = _1(), x = Ke(p), _ = f(x), m = f(_), k = g(_, 2);
  {
    var S = (oe) => {
      var Me = c1();
      let Oe;
      var we = f(Me);
      I(() => {
        Oe = Fe(Me, 1, "link svelte-1xjbga", null, Oe, { bad: n(r).state === "failed" }), N(we, n(c) ? "Show progress" : n(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", Me, () => w(s, !0)), y(oe, Me);
    };
    J(k, (oe) => {
      n(r) && n(r).state !== "idle" && oe(S);
    });
  }
  var T = g(x, 2), A = f(T), L = f(A), C = f(L), U = g(L, 2);
  {
    var q = (oe) => {
      var Me = u1(), Oe = f(Me);
      I(() => N(Oe, n(o))), y(oe, Me);
    };
    J(U, (oe) => {
      n(o) && oe(q);
    });
  }
  var D = g(U, 2), R = f(D);
  {
    var F = (oe) => {
      var Me = tn();
      I(() => N(Me, `${n(d) ? `Stopped at “${a[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(oe, Me);
    }, z = (oe) => {
      var Me = tn("The grid now matches your rules.");
      y(oe, Me);
    }, G = (oe) => {
      var Me = tn("This can take a few minutes. You can close this and it carries on.");
      y(oe, Me);
    };
    J(R, (oe) => {
      n(r)?.state === "failed" ? oe(F) : n(r)?.state === "done" ? oe(z, 1) : n(c) && oe(G, 2);
    });
  }
  var B = g(D, 2);
  {
    var de = (oe) => {
      var Me = d1(), Oe = f(Me);
      I(() => N(Oe, n(r).error)), y(oe, Me);
    };
    J(B, (oe) => {
      n(r)?.state === "failed" && oe(de);
    });
  }
  var le = g(B, 2);
  ht(le, 21, () => n(r)?.steps ?? [], oa, (oe, Me) => {
    var Oe = p1(), we = f(Oe), Se = f(we), Ne = f(Se);
    {
      var We = (ct) => {
        var it = f1();
        y(ct, it);
      }, ve = (ct) => {
        var it = v1();
        y(ct, it);
      }, Te = (ct) => {
        var it = h1();
        I(() => ce(it, "r", n(Me).state === "running" ? 4 : 2)), y(ct, it);
      };
      J(Ne, (ct) => {
        n(Me).state === "done" ? ct(We) : n(Me).state === "failed" ? ct(ve, 1) : ct(Te, -1);
      });
    }
    var V = g(we, 2), ie = f(V), He = g(ie), nt = f(He), et = g(V, 2), Ie = f(et), at = g(et, 2);
    {
      var ot = (ct) => {
        var it = g1(), yt = g(f(it), 2), Ce = f(yt);
        I(
          ($e) => {
            it.open = n(Me).state === "failed", N(Ce, $e);
          },
          [() => n(Me).log.join(`
`)]
        ), y(ct, it);
      };
      J(at, (ct) => {
        n(Me).log.length && ct(ot);
      });
    }
    I(() => {
      Fe(Oe, 1, go(n(Me).state), "svelte-1xjbga"), N(ie, a[n(Me).name] ?? n(Me).name), N(nt, `, ${n(Me).state ?? ""}`), N(Ie, n(Me).seconds === null ? "" : n(Me).seconds + " s");
    }), y(oe, Oe);
  });
  var te = g(le, 2);
  {
    var Q = (oe) => {
      var Me = m1(), Oe = g(f(Me), 6), we = f(Oe);
      I(() => N(we, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(oe, Me);
    };
    J(te, (oe) => {
      n(u) && oe(Q);
    });
  }
  var ke = g(te, 2), se = f(ke), fe = f(se), re = g(se, 2);
  fl(re), Mn(T, (oe) => w(l, oe), () => n(l)), I(() => {
    _.disabled = n(c), N(m, n(c) ? "Applying…" : "Apply to grid"), N(C, n(r)?.state === "done" ? "Applied" : n(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(fe, `${n(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", _, v), At("close", T, () => w(s, !1)), X("click", T, (oe) => oe.target === n(l) && w(s, !1)), X("click", re, () => w(s, !1)), y(e, p), Mt();
}
zt(["click"]);
var w1 = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), mi = /* @__PURE__ */ M("<option> </option>"), y1 = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), x1 = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function k1(e, t) {
  St(t, !0);
  let a = ee(t, "candidate", 3, null), r = ee(t, "saving", 3, !1), s = ee(t, "counts", 3, null), o = ee(t, "busy", 3, !1);
  const l = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims"
  ], i = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="]
  }, c = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size"
  }, u = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ j(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ j(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ j(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ j(() => {
    if (!s())
      return o() ? "Counting…" : n(p) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, L = Hn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const C = `${vt(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${L})`;
    return A > 0 ? `Excludes ${C} more.` : `Brings back ${C}.`;
  });
  function _(A, L) {
    const C = { ...a(), [A]: L };
    if (A === "column") {
      const U = i[L] ?? ["="];
      U.includes(C.op) || (C.op = U[0]), C.value = d.has(L) ? 0 : "";
    }
    A === "op" && L === "is null" && (C.value = null), A === "value" && d.has(C.column) && (C.value = Number(L) || 0), t.onedit(C);
  }
  var m = Bn(), k = Ke(m);
  {
    var S = (A) => {
      var L = w1(), C = f(L), U = f(C), q = g(C, 2);
      I((D) => N(U, `Showing ${D ?? ""}.`), [() => no(a()).toLowerCase()]), X("click", q, function(...D) {
        t.onclear?.apply(this, D);
      }), y(A, L);
    }, T = (A) => {
      var L = x1(), C = f(L), U = f(C), q = f(U);
      q.value = q.__value = "exclude";
      var D = g(q);
      D.value = D.__value = "include";
      var R;
      Ns(U);
      var F = g(U, 2);
      ht(F, 21, () => l, oa, (ve, Te) => {
        var V = mi(), ie = f(V), He = {};
        I(() => {
          N(ie, c[n(Te)]), He !== (He = n(Te)) && (V.value = (V.__value = n(Te)) ?? "");
        }), y(ve, V);
      });
      var z;
      Ns(F);
      var G = g(F, 2);
      ht(G, 21, () => n(h), oa, (ve, Te) => {
        var V = mi(), ie = f(V), He = {};
        I(() => {
          N(ie, u[n(Te)]), He !== (He = n(Te)) && (V.value = (V.__value = n(Te)) ?? "");
        }), y(ve, V);
      });
      var B;
      Ns(G);
      var de = g(G, 2);
      {
        var le = (ve) => {
          var Te = y1();
          I(() => Pa(Te, a().value ?? "")), X("input", Te, (V) => _("value", V.currentTarget.value)), y(ve, Te);
        };
        J(de, (ve) => {
          n(v) && ve(le);
        });
      }
      var te = g(de, 2), Q = f(te);
      Q.value = Q.__value = "end";
      var ke = g(Q);
      ke.value = ke.__value = "0";
      var se;
      Ns(te);
      var fe = g(C, 2), re = f(fe), oe = f(re), Me = f(oe), Oe = g(oe, 2), we = f(Oe), Se = g(re, 2), Ne = f(Se), We = g(Se, 2);
      I(
        (ve, Te, V) => {
          R !== (R = a().decision ?? "exclude") && (U.value = (U.__value = a().decision ?? "exclude") ?? "", ls(U, a().decision ?? "exclude")), z !== (z = a().column) && (F.value = (F.__value = a().column) ?? "", ls(F, a().column)), B !== (B = a().op) && (G.value = (G.__value = a().op) ?? "", ls(G, a().op)), se !== (se = ve) && (te.value = (te.__value = ve) ?? "", ls(te, ve)), N(Me, n(x)), ce(Oe, "title", Te), N(we, V), Se.disabled = r(), N(Ne, r() ? "Saving…" : n(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => yh(a()),
          () => no(a())
        ]
      ), X("change", U, (ve) => _("decision", ve.currentTarget.value)), X("change", F, (ve) => _("column", ve.currentTarget.value)), X("change", G, (ve) => _("op", ve.currentTarget.value)), X("change", te, (ve) => _("at", ve.currentTarget.value)), X("click", Se, function(...ve) {
        t.onconfirm?.apply(this, ve);
      }), X("click", We, function(...ve) {
        t.onclear?.apply(this, ve);
      }), y(A, L);
    };
    J(k, (A) => {
      a() && t.screen.rule === !1 ? A(S) : a() && A(T, 1);
    });
  }
  y(e, m), Mt();
}
zt(["click", "change", "input"]);
var S1 = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), M1 = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), E1 = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), T1 = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function A1(e, t) {
  St(t, !0);
  let a = ee(t, "rules", 19, () => []), r = ee(t, "unmatched", 3, null), s = ee(t, "busy", 3, !1);
  var o = T1(), l = f(o), i = g(f(l));
  {
    var c = (_) => {
      var m = S1(), k = f(m);
      I(() => N(k, a().length)), y(_, m);
    };
    J(i, (_) => {
      a().length && _(c);
    });
  }
  var u = g(l, 2), d = f(u), h = g(u, 2), v = f(h);
  ht(v, 19, a, (_) => _.id, (_, m, k) => {
    var S = M1(), T = f(S), A = f(T), L = g(T, 2), C = f(L), U = g(L, 2);
    let q;
    var D = f(U), R = g(U, 2), F = f(R), z = g(R, 2), G = f(z), B = g(G, 2), de = g(B, 2);
    I(
      (le, te, Q) => {
        N(A, n(k) + 1), ce(L, "title", n(m).predicate), N(C, le), q = Fe(U, 1, "dec svelte-aof9c2", null, q, { exclude: n(m).decision === "exclude" }), N(D, n(m).decision === "exclude" ? "Exclude" : "Keep"), N(F, `${te ?? ""} files · ${Q ?? ""}`), G.disabled = s() || n(k) === 0, ce(G, "aria-label", `Move rule ${n(k) + 1} up`), B.disabled = s() || n(k) === a().length - 1, ce(B, "aria-label", `Move rule ${n(k) + 1} down`), de.disabled = s(), ce(de, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => no(n(m).term),
        () => vt(n(m).paths),
        () => Hn(n(m).bytes)
      ]
    ), X("click", G, () => t.onmove(n(m), n(k) - 1)), X("click", B, () => t.onmove(n(m), n(k) + 1)), X("click", de, () => t.ondelete(n(m))), y(_, S);
  });
  var p = g(v, 2);
  {
    var x = (_) => {
      var m = E1(), k = g(f(m), 6), S = f(k);
      I((T, A) => N(S, `${T ?? ""} files · ${A ?? ""}`), [
        () => vt(r().paths),
        () => Hn(r().bytes)
      ]), y(_, m);
    };
    J(p, (_) => {
      r() && _(x);
    });
  }
  I(() => N(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), Mt();
}
zt(["click"]);
function lo(e) {
  return e.k ?? e.s;
}
function kr(e) {
  const t = e.m ?? [e];
  return {
    key: lo(e),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function R1(e, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = e.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || P1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : e;
}
function P1(e, t) {
  return e.length === t.length && e.every((a, r) => a === t[r]);
}
function _i(e, t) {
  const a = e.filter((r) => r.key !== t.key);
  return a.length === e.length ? [...e, t] : a;
}
function Oo(e, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const r = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !r.has(s.key))];
}
function z1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, a) => t + a.ids.length, 0)
  };
}
function C1(e) {
  const t = Object.entries(e.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${du(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function du(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function L1(e, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return C1(e) + `
` + a;
}
function O1() {
  let e = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, h, v = null, p = !1, x = qr) {
      (!(u === r && d === s && v === o && p === l && x === i) || c[0] !== e[0] || c.length < a) && (t = [], a = 0, r = u, s = d, o = v, l = p, i = x), e = c, !(r <= 0) && (a = ol(t, e, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = Sn(t, c, c);
      return u ? Ca(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[fu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = Sn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, h) => N1({ rows: t, items: e, width: r, look: s }, c, u, d, h)
  };
}
function fu(e, t) {
  let a = 0, r = e.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    e[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function N1({ rows: e, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = fu(e, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const v = Na(e[d], t, a, r)[s - e[d].from], p = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: Na(e[h], t, a, r).reduce(
    (k, S) => x(S) < x(k) ? S : k
  ).index, goal: p };
  function m(k) {
    return Sn(e, k, k)[0];
  }
}
function I1(e, t, a, r = null) {
  const s = [];
  if (e.forEach(({ day: _, top: m }, k) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: m, end: Math.max(m, Math.min(t, e[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const h = d ? s.find((_) => _.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((_) => {
    const m = { year: _.year, y: p, tall: u + (_ === h ? 12 * c : 0), slots: Array(12).fill(null) }, k = _ === h ? c : Math.max(0, u - c) / 12;
    for (const S of _.held) {
      const T = Number(S.day.slice(5, 7)) - 1, A = l ? 11 - T : T;
      m.slots[A] = { ...S, y: p + c + A * k, tall: k };
    }
    return p += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function No({ rungs: e }, t) {
  const r = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var D1 = /* @__PURE__ */ M("<b> </b>"), F1 = /* @__PURE__ */ M("<div><span> </span> <!></div>"), j1 = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function B1(e, t) {
  St(t, !0);
  let a = ee(t, "months", 19, () => []), r = ee(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ j(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ j(() => I1(a(), n(h), n(l), n(d))), p = /* @__PURE__ */ j(() => n(v).rungs), x = /* @__PURE__ */ j(() => n(i) === null || !n(p).length ? null : No(n(v), n(i))), _ = /* @__PURE__ */ j(() => {
    const F = Array.from({ length: 12 }, (z, G) => yf(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return n(v).newest ? F.reverse() : F;
  });
  Pt(() => {
    const F = n(o)?.slice(0, 4);
    if (n(c) || !F) return;
    const z = setTimeout(() => w(d, F, !0), s);
    return () => clearTimeout(z);
  });
  let m = null;
  Pt(() => {
    r() || !a().length || (m = null, an(S));
  });
  function k({ day: F, top: z }) {
    window.scrollTo(0, z), m = { day: F, y: window.scrollY }, S();
  }
  function S() {
    m?.y !== window.scrollY && (m = null);
    const F = m ? m.day : t.dayAt(window.scrollY);
    F !== void 0 && F?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, F, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const T = (F) => Math.max(0, Math.min(n(l), F.clientY - F.currentTarget.getBoundingClientRect().top));
  function A(F) {
    F.button !== 0 || !n(p).length || (F.preventDefault(), F.currentTarget.setPointerCapture(F.pointerId), w(c, !0), w(i, T(F), !0), k(No(n(v), n(i))));
  }
  function L(F) {
    const z = n(i);
    w(i, T(F), !0), n(c) && n(i) !== z && k(No(n(v), n(i)));
  }
  function C(F) {
    w(c, !1), w(i, null), F.pointerType !== "mouse" && w(u, !1);
  }
  function U() {
    n(c) || (w(u, !1), w(i, null));
  }
  var q = j1();
  let D, R;
  ht(q, 21, () => a().length > 1 ? n(p) : [], (F) => F.year, (F, z) => {
    const G = /* @__PURE__ */ j(() => n(o)?.startsWith(n(z).year));
    var B = F1();
    let de, le;
    var te = f(B);
    let Q;
    var ke = f(te), se = g(te, 2);
    ht(se, 17, () => n(z).slots, oa, (fe, re, oe) => {
      var Me = D1();
      let Oe;
      Dt(Me, "", {}, { "--slot": oe + 1 });
      var we = f(Me);
      I(
        (Se) => {
          Oe = Fe(Me, 1, "svelte-13u5rpl", null, Oe, Se), N(we, n(re) ? n(_)[oe] : "");
        },
        [
          () => ({
            none: !n(re),
            here: n(G) && n(re)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(re) && n(re).day === n(x)?.day
          })
        ]
      ), y(fe, Me);
    }), I(
      (fe, re) => {
        de = Fe(B, 1, "rung svelte-13u5rpl", null, de, { open: n(v).named && n(z).year === n(d) }), le = Dt(B, "", le, { "--y": `${n(z).y ?? ""}px` }), Q = Fe(te, 1, "svelte-13u5rpl", null, Q, fe), N(ke, re);
      },
      [
        () => ({
          here: n(G),
          aim: n(x)?.day.startsWith(n(z).year)
        }),
        () => n(z).year.slice(2)
      ]
    ), y(F, B);
  }), I(() => {
    D = Fe(q, 1, "edge svelte-13u5rpl", null, D, { using: n(u) }), ce(q, "hidden", r()), R = Dt(q, "", R, { "--pitch": `${n(v).pitch ?? ""}px` });
  }), At("pointerenter", q, () => w(u, !0)), X("pointerdown", q, A), X("pointermove", q, L), X("pointerup", q, C), At("pointercancel", q, C), At("pointerleave", q, U), Qa(q, "clientHeight", (F) => w(l, F)), y(e, q), Mt();
}
zt(["pointerdown", "pointermove", "pointerup"]);
const q1 = 1.35, H1 = 1.55, Y1 = 1.1, U1 = 25, K1 = 15;
function W1({ size: e, speed: t }, a, r, s = !1) {
  const o = s ? U1 : K1, l = r / 1e3, i = Math.log(e / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, h = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(h) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: h };
}
function bi(e, t, a = null) {
  const r = t > e, s = (i, c) => r ? i / c : c / i, o = Cl.filter((i) => s(i, e) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, e) <= (a ? H1 : q1));
  return a ? l.find((i) => s(a(i), a(e)) >= Y1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const wi = (e, t, a) => Math.log(e / t) / Math.log(a / t);
function G1(e, t) {
  if (!e) return 1;
  const a = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function X1({ middle: e, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - e));
}
function V1(e, t, a, r) {
  const s = (_, m) => {
    const k = _.rows[m];
    return Na(k, _.items, _.width, _.look).map(({ index: S, x: T, w: A, dy: L }) => ({
      index: S,
      x: T,
      y: k.top + L,
      w: A,
      h: k.height - L,
      top: k.top
    }));
  }, o = Sn(e.rows, ...a), l = Sn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = J1(e.rows, t.rows, i, c, e.middle, a[1] - a[0]), h = [], v = ({ x: _, w: m }) => _ + m <= 0 || _ >= e.width, p = (_, [m, k]) => _.top + _.height >= m && _.top <= k;
  for (const [_, m] of u) {
    if (!p(e.rows[_], a) && !p(t.rows[m], r)) continue;
    const k = s(e, _), S = s(t, m), T = Math.max(k[0].index, S[0].index), A = Math.min(k[k.length - 1].index, S[S.length - 1].index), L = (C, U) => C[U - C[0].index];
    for (const C of k) {
      const { index: U } = C, q = U >= T && U <= A, D = U < T ? T : A, R = q ? L(S, U) : yi(C, L(k, D), L(S, D));
      h.push({ index: U, a: C, b: R, only: q ? 0 : -1, fade: q || v(R) ? 0 : -1 });
    }
    for (const C of S) {
      const { index: U } = C;
      if (U >= T && U <= A) continue;
      const q = U < T ? T : A, D = yi(C, L(S, q), L(k, q));
      h.push({ index: U, a: D, b: C, only: 1, fade: v(D) ? 0 : 1 });
    }
  }
  const x = (_, m, k, S, T) => {
    const [A, L] = io(_.rows, i, c);
    for (let C = A; C <= L; C++) {
      if (S.has(C) || !p(_.rows[C], k)) continue;
      const U = Q1(_, m, S, C);
      for (const q of s(_, C)) {
        const D = U(q);
        h.push({ index: q.index, a: T < 0 ? q : D, b: T < 0 ? D : q, only: T, fade: T });
      }
    }
  };
  return x(e, t, a, u, -1), x(t, e, r, d, 1), h;
}
function io(e, t, a) {
  const r = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      e[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function Z1(e, t, a) {
  let [r] = io(e, t, a), s = 0;
  for (; e[r] && e[r].from < a; r++)
    s += (Math.min(a, e[r].to) - Math.max(t, e[r].from)) * Math.log(e[r].height);
  return Math.exp(s / (a - t));
}
function J1(e, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = io(e, a, r), [c, u] = io(t, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const _ = Math.min(e[p].to, t[x].to) - Math.max(e[p].from, t[x].from), m = Math.abs(e[p].top + e[p].height / 2 - s);
    _ > 0 && d.push({ i: p, j: x, worth: _ / (1 + 2 * m / o) }), e[p].to < t[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const h = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    h.has(p) || v.has(x) || (h.set(p, x), v.set(x, p));
  return { ofA: h, ofB: v };
}
function yi(e, t, a) {
  const r = a.h / t.h, o = e.x > t.x ? a.x + a.w + (e.x - t.x - t.w) * r : a.x + (e.x - t.x) * r, l = a.top;
  return { x: o, y: l + (e.y - e.top) * r, w: e.w * r, h: e.h * r, top: l };
}
function Q1(e, t, a, r) {
  const s = t.size / e.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let p = r + v; e.rows[p] && Math.abs(p - r) < 12; p += v)
      if (a.has(p)) return { here: o(e.rows[p]), there: o(t.rows[a.get(p)]) };
    return null;
  }, i = o(e.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, h = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const ir = 640, $1 = ir * ir / 2, Ea = 32, xi = 24, ki = 8, em = 3, tm = 15e3, nm = 2, am = 4, rm = 80;
function sm(e, t, a) {
  const r = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let h = [], v = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), _ = 0, m = 0, k = 0, S = 0, T = !1, A = !1;
  function L(z) {
    if (!A) {
      h = z.slice(0, Ea * (T ? s.length : xi)), v = new Set(h);
      for (let G = h.length - 1; G >= 0; G--) {
        const B = o.get(h[G]);
        B !== void 0 && (o.delete(h[G]), o.set(h[G], B));
      }
      C();
    }
  }
  function C() {
    const z = performance.now();
    for (; !A && k < em && u.length < ki * 2; ) {
      const G = [];
      for (const B of h)
        if (!(o.has(B) || i.has(B) || z - (c.get(B) ?? -1 / 0) < tm) && G.push(B) === ki)
          break;
      if (!G.length) return;
      for (const B of G) i.add(B);
      U(G);
    }
  }
  async function U(z) {
    k++;
    try {
      const G = await fetch("/g?l=" + z.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const B = new Uint8Array(await G.arrayBuffer());
      let de = z.length;
      z.forEach((le, te) => {
        if (B[te] !== 1) {
          c.set(le, performance.now()), i.delete(le);
          return;
        }
        u.push({ hash: le, data: B.subarray(de, de += $1) });
      });
    } catch {
      for (const G of z)
        c.set(G, performance.now()), i.delete(G);
    }
    k--, !A && (u.length && !S && (S = requestAnimationFrame(R)), C());
  }
  function q() {
    for (; !T; ) D();
    if (l.length) return l.pop();
    for (const [z, G] of o)
      if (!(v.has(z) || p.has(z)))
        return o.delete(z), G;
    return null;
  }
  function D() {
    const z = e.createTexture();
    if (e.bindTexture(r, z), e.texStorage3D(r, 1, t, ir, ir, Ea), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(z), T = !0;
      return;
    }
    e.texParameteri(r, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(r, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(r, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const G = s.push(z) * Ea - Ea;
    for (let B = Ea - 1; B >= 0; B--) l.push(G + B);
    T = s.length === xi;
  }
  function R() {
    if (S = 0, A) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const z = performance.now() + 2;
    for (; u.length && d.length < am && performance.now() < z; ) {
      for (let G = 0; G < nm && u.length; ) {
        const { hash: B, data: de } = u.shift();
        if (i.delete(B), !v.has(B)) continue;
        const le = q();
        if (le === null) {
          c.set(B, performance.now());
          continue;
        }
        e.bindTexture(r, s[Math.floor(le / Ea)]), e.compressedTexSubImage3D(r, 0, 0, 0, le % Ea, ir, ir, 1, t, de), o.set(B, le), x.add(B), G++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (S = requestAnimationFrame(R)), x.size && !m && (m = setTimeout(F, Math.max(0, _ + rm - performance.now()))), C();
  }
  function F() {
    m = 0, _ = performance.now();
    const z = x;
    x = /* @__PURE__ */ new Set(), a(z);
  }
  return {
    SIDE: ir,
    want: L,
    /** Where a photograph's is, or null. */
    find(z) {
      const G = o.get(z);
      return G === void 0 ? null : { texture: s[Math.floor(G / Ea)], layer: G % Ea };
    },
    /** These stay where they are until something else is pinned. */
    pin(z) {
      p = z;
    },
    stop() {
      A = !0, cancelAnimationFrame(S), clearTimeout(m), u.length = 0, o.clear();
    }
  };
}
const Wa = 256, Si = Wa * Wa / 2, om = 0.9, Sr = 256, lm = 128, im = 64, Mi = 2, cm = 2, um = 5e3, dm = 8, fm = 16, vm = 4, hm = 5, Ei = 1, Ti = [4, 4, 4, 4, 3, 2], Io = 21, gm = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, pm = 12, mm = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, _m = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp float side; // of the pictures
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * side;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Ai(e, t, a) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const r = e.w / e.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Ri(e, t, { x: a, y: r, w: s, h: o }) {
  return lu(e, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const il = (e) => e > Wa * om;
function bm(e, t, a, r, s) {
  const o = s ? a - t * (1 + Ei) : t * Ei;
  return Math.round(Math.max(0, Math.min(e - o, r - a)));
}
function wm(e) {
  const t = e.createProgram();
  for (const [a, r] of [[e.VERTEX_SHADER, mm], [e.FRAGMENT_SHADER, _m]]) {
    const s = e.createShader(a);
    e.shaderSource(s, r), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function ym(e, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? wm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let p = 0, x = !1, _ = !1;
  r.useProgram(o);
  const m = (Ce) => r.getUniformLocation(o, Ce), k = m("size"), S = m("from"), T = m("to"), A = m("turn"), L = m("spread"), C = m("side"), U = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, U);
  for (const Ce of Ti.keys())
    r.enableVertexAttribArray(Ce), r.vertexAttribDivisor(Ce, 1);
  r.enable(r.BLEND);
  const q = sm(r, l, (Ce) => {
    for (const $e of Ce) Ne.has($e) && (ve = !0);
    ve && t.arrived();
  }), D = [];
  let R = 0, F = !1, z = 0, G = 0;
  function B() {
    for (; !_ && !x && !F && R < Mi && R + D.length < Mi + cm; ) {
      const Ce = t.next(im);
      if (!Ce.length) break;
      for (const $e of Ce) d.add($e);
      le(Ce);
    }
    _ || R || D.length || (h.size && !x && !G && z < dm && (G = setTimeout(de, um * 2 ** Math.min(z++, 4))), t.idle());
  }
  function de() {
    clearTimeout(G), G = 0, F = !1;
    for (const Ce of h) d.delete(Ce);
    h.clear(), B();
  }
  async function le(Ce) {
    R++;
    try {
      const $e = await fetch("/g?s=" + Ce.join("."));
      if (!$e.ok) throw new Error(String($e.status));
      const je = new Uint8Array(await $e.arrayBuffer()), tt = Ce.filter((Xe, Ze) => je[Ze] === 1);
      tt.length && (D.push({ hashes: tt, data: je.subarray(Ce.length) }), z = 0), Ce.forEach((Xe, Ze) => je[Ze] === 1 || h.add(Xe));
    } catch {
      for (const $e of Ce) h.add($e);
      F = !0;
    }
    R--, !_ && (D.length && ke(), B());
  }
  const te = [];
  let Q = 0;
  function ke() {
    !Q && !_ && (Q = requestAnimationFrame(se));
  }
  function se() {
    if (Q = 0, _) return;
    for (; te.length && r.getSyncParameter(te[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(te.shift());
    const Ce = performance.now() + 2;
    let $e = !1;
    for (; D.length && !x && te.length < vm && performance.now() < Ce; ) {
      const je = D[0], tt = p % Sr;
      if (tt === 0 && !fe()) break;
      const Xe = Math.min(fm, je.hashes.length, Sr - tt);
      r.bindTexture(i, v[Math.floor(p / Sr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        tt,
        Wa,
        Wa,
        Xe,
        l,
        je.data.subarray(0, Xe * Si)
      );
      for (const Ze of je.hashes.splice(0, Xe))
        u.set(Ze, p++), Se.has(Ze) && (ve = !0);
      je.data = je.data.subarray(Xe * Si), je.hashes.length || D.shift(), te.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), $e = !0;
    }
    x && (D.length = 0), $e && t.arrived(), D.length && ke(), B();
  }
  function fe() {
    if (v.length >= lm)
      return x = !0, !1;
    const Ce = r.createTexture();
    return r.bindTexture(i, Ce), r.texStorage3D(i, 1, l, Wa, Wa, Sr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ce), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ce), !0);
  }
  let re = 0, oe = 0, Me = 0, Oe = 0, we = !0;
  const Se = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), ve = !1, Te = "";
  function V() {
    const Ce = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ce === Te && !we) return !1;
    Te = Ce;
    const { rim: $e, ink: je, drops: tt, shine: Xe, dim: Ze } = gm[Te];
    return r.uniform1f(m("px"), Oe), r.uniform4fv(m("rim"), $e), r.uniform3fv(m("shadow"), je), r.uniform3fv(m("drops"), tt), r.uniform1f(m("shine"), Xe), r.uniform1f(m("dim"), Ze), !0;
  }
  function ie(Ce, $e, je) {
    $e === oe && Ce === Me && je === Oe || (oe = $e, Me = Ce, Oe = je, a.width = Math.round(Ce * je), a.height = Math.round($e * je), a.style.width = Ce + "px", a.style.height = $e + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), we = !0);
  }
  function He({ rows: Ce, items: $e, width: je, look: tt, top: Xe, upward: Ze, vh: mt, whole: Ct, between: It }) {
    if (_ || je <= 0) return;
    const W = window.devicePixelRatio || 1, ne = Math.min(mt * hm, Math.ceil(Ct), Math.floor(c / W));
    if (a.hidden = ne <= 0, a.hidden) return;
    ie(je, ne, W), V() && (we = !0);
    const Ae = bm(Xe, mt, oe, Ct, Ze), Ee = Xe - re < mt * (Ze ? 2 : 0.25) && re > 0 || re + oe - Xe - mt < mt * (Ze ? 0.25 : 2) && re + oe < Ct;
    if (!we && (!Ee || Ae === re)) return;
    we = !1, re = Ae, a.style.transform = "translateY(" + re + "px)";
    const rt = [], lt = It(re, re + oe);
    for (let H = lt ? lt[0] : 0; lt && H <= lt[1]; H++) {
      const { top: me, height: Re } = Ce[H];
      for (const { index: ae, x: _e, w: pe, dy: K } of Na(Ce[H], $e, je, tt)) {
        const he = { x: _e, y: me + K, w: pe, h: Re - K };
        rt.push({ index: ae, a: he, b: he, fade: 0 });
      }
    }
    const Qe = nt(rt, $e, tt, re, re);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, U), r.bufferData(r.ARRAY_BUFFER, Qe.data, r.STREAM_DRAW), et(Qe);
  }
  function nt(Ce, $e, je, tt, Xe) {
    const Ze = Oe;
    Se.clear(), Ne.clear(), We = /* @__PURE__ */ new Set(), ve = !1;
    const mt = [[], []];
    let Ct = 0;
    const It = (Ee, rt, lt, Qe, H, me, Re) => {
      let ae = u.get(Ee.s);
      ae === void 0 && (Se.add(Ee.s), ae = u.get(rt.s), Ee = rt);
      let _e = ae === void 0 ? null : v[Math.floor(ae / Sr)], pe = ae === void 0 ? -1 : ae % Sr;
      const K = il(Math.max(Qe.w, Qe.h, H.w, H.h) * Ze);
      if (me <= 0 && (K || ae === void 0)) {
        const qe = q.find(Ee.s);
        qe && ({ texture: _e, layer: pe } = qe), K && (qe ? We : Ne).add(Ee.s);
      }
      const [he, Ge] = Ai(Ee, Qe.w, Qe.h), [Be, Je] = Qe === H ? [he, Ge] : Ai(Ee, H.w, H.h), De = mt[Re ? 0 : 1][Math.max(0, me)] ??= /* @__PURE__ */ new Map();
      let ze = De.get(_e);
      ze || De.set(_e, ze = []), ze.push(
        Qe.x * Ze,
        (Qe.y - tt) * Ze,
        Qe.w * Ze,
        Qe.h * Ze,
        H.x * Ze,
        (H.y - Xe) * Ze,
        H.w * Ze,
        H.h * Ze,
        he,
        Ge,
        Be,
        Je,
        pe,
        (me < 0 ? 3 : 5) * Ze,
        me,
        Re,
        lt[0],
        lt[1],
        lt[2],
        Math.min(Qe.shown ?? Qe.h, Qe.h) * Ze,
        Math.min(H.shown ?? H.h, H.h) * Ze
      ), Ct++;
    };
    for (const { index: Ee, a: rt, b: lt, fade: Qe } of Ce) {
      const H = $e[Ee], me = u.has(H.s) ? [0, 0, 0] : t.colour(H);
      if (!me) {
        Se.add(H.s);
        continue;
      }
      const Re = ll(je, H);
      if (It(H, H, me, rt, lt, Re.length ? 0 : -1, Qe), !Re.length) continue;
      const ae = Ri(je, Re.length, rt), _e = rt === lt ? ae : Ri(je, Re.length, lt);
      Re.forEach((pe, K) => It(pe, H, me, ae[K], _e[K], K + 1, Qe));
    }
    for (const Ee of mt) Ee.reverse();
    const W = new Float32Array(Ct * Io);
    let ne = 0;
    for (const Ee of mt.flat())
      for (const rt of Ee?.values() ?? [])
        W.set(rt, ne), ne += rt.length;
    const Ae = mt.map(
      (Ee) => Ee.filter(Boolean).map(
        (rt) => [...rt].map(([lt, Qe]) => ({ texture: lt, floats: Qe.length }))
      )
    );
    return { data: W, passes: Ae };
  }
  function et({ passes: Ce }) {
    let $e = 0;
    for (const je of Ce)
      for (const tt of je) {
        je.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(L, pm * Oe), Ie($e, tt.reduce((Xe, { floats: Ze }) => Xe + Ze, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(L, 0);
        for (const { texture: Xe, floats: Ze } of tt)
          r.bindTexture(i, Xe), r.uniform1f(C, v.includes(Xe) ? Wa : q.SIDE), Ie($e, Ze), $e += Ze;
      }
  }
  function Ie(Ce, $e) {
    let je = Ce * 4;
    Ti.forEach((tt, Xe) => {
      r.vertexAttribPointer(Xe, tt, r.FLOAT, !1, Io * 4, je), je += tt * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, $e / Io);
  }
  const at = r.createBuffer();
  let ot = null;
  function ct(Ce, $e, je, { width: tt, top: Xe, vh: Ze }) {
    if (_) return;
    const mt = window.devicePixelRatio || 1;
    a.hidden = !1, ie(tt, Math.max(oe, Ze), mt), (Xe < re || Xe + Ze > re + oe) && (re = Xe < re ? Xe : Xe + Ze - oe, a.style.transform = "translateY(" + re + "px)"), V(), we = !0, r.bindBuffer(r.ARRAY_BUFFER, at), (ot?.near !== Ce.near || ve) && (ot = { near: Ce.near, set: nt(Ce.near, Ce.items, Ce.look, ...Ce.down) }, r.bufferData(r.ARRAY_BUFFER, ot.set.data, r.STATIC_DRAW), q.pin(We)), r.uniform1f(S, ($e[0] + Xe - re) * mt), r.uniform1f(T, ($e[1] + Xe - re) * mt), r.uniform1f(A, je), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((re + oe - Xe - Ze) * mt), a.width, Math.ceil(Ze * mt) + 1), et(ot.set), r.disable(r.SCISSOR_TEST);
  }
  function it() {
    ot = null, q.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(A, 0), we = !0;
  }
  function yt() {
    _ = !0, clearTimeout(G), cancelAnimationFrame(Q), D.length = 0, u.clear(), q.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (yt(), t.lost());
  }), e.prepend(a), {
    paint: He,
    glide: ct,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: it,
    /** Whether a photograph's picture is here to draw. */
    has: (Ce) => u.has(Ce),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: q.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ce) => We.has(Ce),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ce) => d.has(Ce),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      z = 0, F ? de() : B();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      we = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ve && (we = !0), ve;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Pi = 2500, xm = 6e4, zi = 2, km = 200, Ci = 0.5, Sm = 2, Mm = 2, Em = 3e3, Tm = 4, Li = 1, Do = 2, Oi = 4, Am = 3e7, Fo = 1.2, Ds = 110, Rm = 40, Pm = 2200, Ni = 120, zm = 450, Cm = 4, Lm = 80, Ii = 150, Di = 4, Fi = 1, Om = 200, ln = /* @__PURE__ */ new WeakMap();
function Nm(e) {
  return ln.get(e).photo.getBoundingClientRect();
}
function Im(e) {
  const { cards: t } = ln.get(e), a = /* @__PURE__ */ new Map();
  for (const r of t)
    r.hidden || a.set(Number(r.dataset.id), r.getBoundingClientRect());
  return a;
}
function Dm(e, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = a.look ?? "plain", p = a.order ?? null, x = a.beside ?? !1, _ = a.tall ?? qr, m = Pr(_), k = 0, S = null, T = null, A = null, L = null, C = !1, U = !1, q = 0, D = 0, R = 0, F = a.onState || (() => {
  }), z = !0, G = 0, B = !1, de = !1, le = !1;
  function te(b) {
    if (q <= 0) return;
    const E = s.length, O = ye ? ye.began : m;
    if (h = ol(s, r, h, q, b, v, p, x, O), s.length > E) {
      const Y = s[s.length - 1];
      k = Y.top + Y.height + rn;
      for (const Z of s.slice(E)) o.push(...zo(Z, r, q, v));
    }
    ke();
  }
  function Q() {
    if (T === null || C || q <= 0 || h >= T) return 0;
    const b = s.length ? h / s.length : Math.max(1, q / m), E = s.length ? k / s.length : m + rn, O = Math.round((T - h) / b * E);
    return Math.max(0, Math.min(O, Am - k));
  }
  function ke() {
    e.style.height = k + Q() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function se() {
    return window.scrollY - e.offsetTop;
  }
  function fe(b) {
    for (const Z of [c, i])
      for (let ge = Z.length - 1; ge >= 0; ge--)
        if (Z[ge].classList.contains("stacked") === b) return Z.splice(ge, 1)[0];
    const E = document.createElement("div");
    E.className = b ? "tile stacked" : "tile", E.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      ln.get(E).thumbed = !0, et(E);
    }), Y.addEventListener("error", () => E.classList.add("missing")), O.appendChild(Y), E.appendChild(O), ln.set(E, { img: Y, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), a.extend && a.extend(E), E;
  }
  function re(b, E, O = !1) {
    const Y = ln.get(E);
    for (const Z of [Y.img, ...Y.cards.map((ge) => ge.firstChild)])
      Z.complete || Z.removeAttribute("src");
    if (nt(Y), Y.asked = Y.thumbed = !1, E.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(b), Y.kept = O && !E.contains(document.activeElement), Y.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function oe(b) {
    const E = ln.get(b);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((Y) => Y.firstChild.complete) && b.classList.add("dealt");
  }
  function Me(b, E) {
    const O = ln.get(b);
    for (; O.cards.length < E; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const Z = document.createElement("img");
      Z.decoding = "async", Z.draggable = !1, Z.fetchPriority = "low", Z.addEventListener("load", () => {
        Y.classList.add("in"), oe(b);
      }), Z.addEventListener("error", () => oe(b)), Y.appendChild(Z), b.insertBefore(Y, b.firstChild), Y.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(Y);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Oe(b, E, O, Y, Z) {
    const ge = ln.get(b);
    O.length && Me(b, O.length), b.classList.remove("dealt"), ge.frames = O, ge.w = Y, ge.h = Z;
    for (const xe of ge.cards)
      xe.hidden || (xe.hidden = !0, xe.className = "print");
    ge.tally && (ge.tally.firstChild.data = String(E.n));
  }
  function we(b, E) {
    const O = lu(v, b.frames.length, b.w, b.h);
    b.frames.forEach((Y, Z) => {
      const ge = b.cards[Z];
      ge.dataset.id = String(Y.id), ge.className = E ? "print" : "print prompt", ge.style.setProperty("--rest", ct(O[Z].rest)), ge.style.setProperty("--open", ct(O[Z].open)), ge.hidden = !1, ge.firstChild.src = Rh(Y.s);
    });
  }
  const Se = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Map();
  let We = 0;
  const ve = (b, E) => a.sharp && !Se.has(b.s) && sg(b, E.w, E.h, devicePixelRatio);
  function Te(b = se()) {
    if (!a.sharp || !z || ye || d && je >= Fo) return;
    const E = window.innerHeight, O = d ? 0 : Math.min(E, je * Ii) * (B ? -1 : 1), Y = [];
    for (const [Z, ge] of l) {
      const xe = ln.get(ge), Ve = r[Z];
      if (!xe.edge && !ve(Ve, xe)) continue;
      const st = xe.y + xe.h / 2 - b - E / 2, pt = Math.abs(st - O) - xe.h / 2, Ot = Math.max(xe.w, xe.h) * devicePixelRatio;
      xe.edge && pt > E * 2 ? (nt(xe), et(ge)) : lr(Ot) > xe.edge && pt < E && Y.push({ el: ge, item: Ve, away: pt, long: Ot });
    }
    Y.sort((Z, ge) => Z.away - ge.away);
    for (const { el: Z, item: ge, long: xe } of Y.slice(0, Cm - We)) V(Z, ge.s, xe);
  }
  async function V(b, E, O) {
    const Y = ln.get(b), Z = new Image();
    He(Y), Y.coming = Z;
    const ge = new Promise((xe, Ve) => Y.halt = Ve);
    Y.edge = lr(O), Z.alt = "", Z.draggable = !1, Z.src = ro(E, O), We++;
    try {
      const xe = Z.decode().catch((Ve) => {
        if (Y.coming !== Z || kn || Y.edge === lr(1 / 0)) throw Ve;
        return Y.edge = lr(1 / 0), Z.src = ro(E), Z.decode();
      });
      await Promise.race([xe, ge]), Y.coming === Z && ie(Y, E, Z);
    } catch {
      Y.coming === Z && (Y.coming = null, Y.sharp || (Y.edge = 0, Se.add(E)));
    }
    et(b), We--, Te();
  }
  function ie(b, E, O) {
    b.sharp?.remove(), b.sharp = O, b.coming = null, b.img.after(O), Ne.delete(E), Ne.set(E, { img: O, edge: b.edge }), Ne.size > Lm && Ne.delete(Ne.keys().next().value);
  }
  function He(b) {
    b.coming?.removeAttribute("src"), b.coming = null, b.halt?.();
  }
  function nt(b) {
    b.sharp?.remove(), He(b), b.sharp = null, b.edge = 0;
  }
  function et(b) {
    const E = ln.get(b), O = r[Number(b.dataset.index)];
    if (!O || !E.thumbed) return;
    const Y = !E.sharp && b.classList.contains("backed") && d?.clear(O.s) && ve(O, E);
    b.classList.toggle("loaded", !Y);
  }
  let Ie = null, at = 0;
  function ot(b, E) {
    if (!d) return;
    const O = je === 0;
    if (clearTimeout(at), O || (at = setTimeout(() => {
      !z || ye || (je = 0, ot(se(), window.innerHeight));
    }, Ds)), Ie && Ie.tall === m && Ie.still === O && Ie.count === s.length && Math.abs(Ie.top - b) < E / 4) return;
    Ie = { top: b, tall: m, still: O, count: s.length };
    const Z = B ? -1 : 1, ge = b + E / 2 + je * Ii * Z, [xe, Ve] = B ? [Di, Fi] : [Fi, Di], st = Sn(s, ge - E * (0.5 + xe), ge + E * (0.5 + Ve));
    if (!st) return d.want([]);
    const pt = [];
    for (let Ht = st[0]; Ht <= st[1]; Ht++) {
      const Dn = s[Ht], Fn = (Dn.top + Dn.height / 2 - ge) * Z;
      pt.push({ row: Dn, away: Fn < 0 ? -Fn * 2 : Fn });
    }
    pt.sort((Ht, Dn) => Ht.away - Dn.away);
    const Ot = [];
    for (const { row: Ht } of pt)
      for (const { index: Dn, w: Fn } of Na(Ht, r, q, v))
        (il(Math.max(Fn, Ht.height) * devicePixelRatio) || O && Ot.length < Om) && Ot.push(r[Dn].s);
    d.want(Ot);
  }
  const ct = ({ y: b, s: E }) => `translateY(${b.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let it = 0;
  function yt(b = se()) {
    if (clearTimeout(it), it = 0, v === "plain" || !z) return;
    const E = window.innerHeight, O = b - E / 2, Y = Sn(s, O, O + E * 2);
    if (Y)
      for (let Z = s[Y[0]].from; Z < s[Y[1]].to; Z++) {
        const ge = ln.get(l.get(Z));
        if (!ge || ge.asked || (ge.asked = !0, !ge.frames.length)) continue;
        const xe = l.get(Z).classList.contains("backed");
        we(ge, je === 0 && !ge.kept && !xe && H.has(Z));
      }
  }
  let Ce = 0, $e = 0, je = 0;
  function tt(b) {
    je < Fo ? (yt(b), Te(b)) : (d || Te(b), clearTimeout(it), it = setTimeout(() => {
      je = 0, yt(), Te();
    }, Ds));
  }
  function Xe(b, E, O, Y, Z, ge) {
    let xe = l.get(b);
    const Ve = r[b];
    if (!xe) {
      const st = ll(v, Ve);
      xe = fe(st.length > 0), xe.dataset.index = String(b);
      const pt = ln.get(xe).img;
      Oe(xe, Ve, st, Y, Z), pt.fetchPriority = ge ? "high" : "low", xe.classList.remove("loaded", "missing"), pt.src = ao(Ve.s);
      const Ot = d?.has(Ve.s) ?? !1;
      xe.classList.toggle("backed", Ot);
      const Ht = ve(Ve, ln.get(xe)) ? Ne.get(Ve.s) : null;
      Ht && !Ht.img.isConnected && Ht.edge >= lr(Math.max(Y, Z) * devicePixelRatio) && (ln.get(xe).edge = Ht.edge, ie(ln.get(xe), Ve.s, Ht.img)), Ot || u.push(b), a.fill && a.fill(xe, Ve), xe.isConnected || e.appendChild(xe), l.set(b, xe);
    }
    ln.get(xe).y = O, xe.style.width = Y + "px", xe.style.height = Z + "px", xe.style.transform = "translate(" + E + "px," + O + "px)";
  }
  function Ze(b) {
    return b.tint === void 0 && (b.tint = b.th ? a.average(b.th) : null), b.tint;
  }
  function mt(b, E) {
    E.th && (E.url === void 0 && (E.url = a.thumbHash(E.th)), E.url && (ln.get(b).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function Ct() {
    R = 0;
    const b = performance.now() + Tm, E = [];
    for (const Y of u) {
      const Z = l.get(Y);
      Z && !Z.classList.contains("loaded") && E.push(Y);
    }
    E.sort((Y, Z) => Number(H.has(Z)) - Number(H.has(Y)));
    let O = 0;
    for (; O < E.length && performance.now() < b; ) {
      const Y = E[O++];
      mt(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of E.slice(O)) u.push(Y);
    u.length && (R = requestAnimationFrame(Ct));
  }
  const It = /* @__PURE__ */ new Map(), W = [];
  let ne = "";
  function Ae(b, E) {
    const O = o.length ? Sn(o, b - E, b + E * 2) : null, Y = O ? O.join() : "";
    if (Y !== ne) {
      ne = Y;
      for (const [Z, ge] of It)
        O && Z >= O[0] && Z <= O[1] || (It.delete(Z), ge.remove(), W.push(ge));
      for (let Z = O?.[0] ?? 0; O && Z <= O[1]; Z++) {
        if (It.has(Z)) continue;
        const ge = o[Z], xe = W.pop() ?? a.makeHead();
        xe.dataset.head = String(Z), Ee(xe, ge), e.appendChild(xe), It.set(Z, xe);
      }
    }
  }
  function Ee(b, E) {
    b.style.width = E.w + "px", b.style.height = E.height + "px", b.style.transform = "translate(" + E.x + "px," + E.top + "px)", a.fillHead(b, E, lt(E.at));
  }
  function rt() {
    for (const b of It.values())
      b.remove(), W.push(b);
    It.clear(), o.length = 0, ne = "";
  }
  function lt(b) {
    const E = Ca(r, b, p);
    let O = b + 1;
    for (; O < r.length && Ca(r, O, p) === E; ) O++;
    return r.slice(b, O);
  }
  let Qe = 0;
  const H = /* @__PURE__ */ new Set();
  let me = 0, Re = 0;
  function ae(b, E, O) {
    cancelAnimationFrame(me), me = 0;
    const Y = O || !d ? 1 / 0 : performance.now() + Mm, Z = s[b[0]].from, ge = s[b[1]].to, xe = [];
    for (const Nt of l.keys()) (Nt < Z || Nt >= ge) && xe.push(Nt);
    const Ve = [];
    for (let Nt = b[0]; Nt <= b[1]; Nt++) Ve.push(Nt);
    const st = window.innerHeight, pt = (Nt) => Nt.top < E + st && Nt.top + Nt.height > E, Ot = (Nt) => pt(Nt) ? 0 : Nt.top < E === B ? 1 : 2;
    Ve.sort((Nt, fn) => Ot(s[Nt]) - Ot(s[fn]) || (B ? fn - Nt : Nt - fn)), H.clear();
    for (const Nt of Ve) {
      if (!pt(s[Nt])) break;
      for (let fn = s[Nt].from; fn < s[Nt].to; fn++) H.add(fn);
    }
    let Ht = !1, Dn = 0;
    const Fn = !K(E, st);
    for (const Nt of Ve) {
      const fn = s[Nt];
      if (!(l.has(fn.from) && l.has(fn.to - 1))) {
        if (!(Fn && pt(fn)) && Y < 1 / 0 && (Ht = Dn++ >= Sm || performance.now() > Y))
          break;
        for (let Vr = fn.from; Vr < fn.to && xe.length; Vr++) {
          const Zr = xe.pop();
          re(Zr, l.get(Zr), !0);
        }
        _e(fn, pt(fn));
      }
    }
    for (const Nt of c) Nt.remove();
    for (i.push(...c.splice(0)); xe.length && !(Ht ||= performance.now() > Y); ) {
      const Nt = xe.pop();
      re(Nt, l.get(Nt));
    }
    Ht && (me = requestAnimationFrame(() => pe())), u.length && !R && (R = requestAnimationFrame(Ct));
  }
  function _e(b, E) {
    for (const O of Na(b, r, q, v))
      Xe(O.index, O.x, b.top + O.dy, O.w, b.height - O.dy, E);
  }
  function pe(b = !1) {
    if (!z || ye) return;
    const E = window.innerHeight, O = window.scrollY, Y = O - e.offsetTop, Z = performance.now();
    if (O !== Ce) {
      B = O > 0 && O < Ce;
      const pt = Math.max(1, Z - $e);
      je += (Math.abs(O - Ce) / pt - je) * (1 - Math.exp(-pt / Rm)), Ce = G = O, $e = Z;
    } else Z - $e >= Ds && (je = 0);
    d?.paint({
      rows: s,
      items: r,
      width: q,
      look: v,
      top: Y,
      upward: B,
      vh: E,
      whole: k,
      between: (pt, Ot) => Sn(s, pt, Ot)
    }), ot(Y, E), Ae(Y, E);
    const ge = K(Y, E), xe = ge ? Ci : B ? Do : Li, Ve = ge ? Ci : B ? Li : Do, st = Sn(s, Y - E * xe, Y + E * (1 + Ve));
    if (st) {
      if (O !== Qe && (Qe = O, dt = B ? Math.max(0, s[st[0]].from - km) : s[st[0]].from), clearTimeout(Re), !b && je >= Fo && ge) {
        clearTimeout(it), Re = setTimeout(pe, Ds);
        return;
      }
      ae(st, Y, b), tt(Y);
    }
  }
  function K(b, E) {
    const O = d && Sn(s, b, b + E);
    if (!O) return !1;
    const Y = s[O[0]].from, Z = s[O[1]].to;
    let ge = 0;
    for (let xe = Y; xe < Z; xe++) d.has(r[xe].s) || ge++;
    return ge <= (Z - Y) * 0.1;
  }
  function he(b = se()) {
    return q <= 0 || !z ? !1 : k - (b + window.innerHeight) < Pi;
  }
  function Ge() {
    return a.readAhead && z && q > 0 && !C && r.length < xm;
  }
  function Be() {
    Ge() ? ze(!0) : d ? d.load() : Je();
  }
  function Je() {
    for (let b = 0; b < zi; b++) qt();
  }
  let De = Promise.resolve();
  function ze(b = !1) {
    return U || C || le || (U = !0, De = Ye(b)), De;
  }
  function qe(b) {
    typeof b.stacks == "number" ? (T = b.stacks, A = typeof b.total == "number" ? b.total : null, L = b.stacked ?? null) : typeof b.total == "number" && (T = b.total);
  }
  async function Ye(b) {
    const E = D;
    let O = !1;
    F({ loading: !b, count: r.length, exhausted: C, total: T, tiles: A, stacked: L });
    try {
      do {
        const Y = await a.fetchPage(S);
        if (E !== D) return;
        for (const Z of Y.photos) r.push(Z);
        S = Y.next, C = S === null, qe(Y), te(C), d?.spoil(), pe(), d?.load(), F({ loading: !b, count: r.length, exhausted: C, total: T, tiles: A, stacked: L });
      } while (!C && he());
    } catch (Y) {
      O = !0, E === D && F({ error: String(Y) });
    } finally {
      E === D && (U = !1, F({ loading: !1, count: r.length, exhausted: C, total: T, tiles: A, stacked: L }), O || Be());
    }
  }
  const ut = /* @__PURE__ */ new Set();
  let gt = 0, dt = 0;
  function _t(b) {
    for (let E = 0; E < r.length; E++) {
      dt >= r.length && (dt = 0);
      const O = b(r[dt]);
      if (O) return O;
      dt++;
    }
    return null;
  }
  const Bt = () => _t(({ s: b }) => ut.has(b) || d?.has(b) ? null : b);
  function Zt(b) {
    const E = /* @__PURE__ */ new Set(), O = ({ s: ge }) => !E.has(ge) && !d.asked(ge), Y = (ge) => O(ge) ? ge.s : null, Z = (ge) => ll(v, ge).find(O)?.s;
    for (const ge of [Y, Z])
      for (let xe; E.size < b && (xe = _t(ge)); ) E.add(xe);
    return [...E];
  }
  async function qt() {
    if (!a.readAhead || a.sparing || gt >= zi) return;
    gt++;
    let b = 0;
    for (let E; z && !U && b < 3 && (E = Bt()) !== null; ) {
      ut.add(E);
      try {
        await (await fetch(ao(E), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, ut.delete(E), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    gt--;
  }
  let Gt = 0;
  function be() {
    z && (G = window.scrollY, !Gt && (Gt = requestAnimationFrame(() => {
      Gt = 0;
      const b = se();
      pe(), Ut && nr(), he(b) && ze();
    })));
  }
  let Pe = null;
  function Ue() {
    const b = Sn(s, se(), se() + window.innerHeight), E = [];
    if (b)
      for (const O of s.slice(b[0], b[1] + 1))
        for (let Y = O.from; Y < O.to; Y++)
          E.push({ id: r[Y].id, at: Y, offset: O.top - se() });
    return E;
  }
  function bt() {
    if (Pe?.y === window.scrollY) return [Pe.anchor];
    const b = Ue(), E = b.filter((O) => O.offset >= e.offsetTop);
    return E.length ? E : b;
  }
  function Kt(b, E = null) {
    er(), Yt = Ie = null;
    const O = E ?? Ue();
    for (const [xe, Ve] of Array.from(l)) re(xe, Ve);
    s.length = 0, rt(), u.length = 0, h = 0, k = 0, d?.spoil();
    const Y = O.find((xe) => xe.offset >= e.offsetTop) ?? O[0];
    let Z = Pe && Pe.y === window.scrollY ? Pe.anchor : Y;
    if (b) {
      b();
      const xe = new Map(r.flatMap((st, pt) => (st.m ?? [st]).map((Ot) => [Ot.id, pt]))), Ve = O.filter((st) => xe.has(st.id)).map((st) => ({ ...st, at: xe.get(st.id), by: Math.abs(xe.get(st.id) - st.at) }));
      Z = Ve.reduce((st, pt) => pt.by < st.by ? pt : st, Ve[0]);
    }
    te(C);
    const ge = Z && s.find((xe) => xe.to > Z.at);
    ge && window.scrollY > 0 ? (window.scrollTo(0, ge.top + e.offsetTop - Z.offset), Pe = { anchor: Z, y: window.scrollY }) : Pe = null, pe(!0), a.laid?.(), he() && ze();
  }
  let ye = null, Yt = null;
  const Jt = () => z && d !== null && K(se(), window.innerHeight);
  function yn(b, E) {
    const O = b.rows.find((Y) => Y.to > E.at) ?? b.rows[b.rows.length - 1];
    return b.middle = E.at < 0 ? 0 : O.top + O.height / 2, b;
  }
  function na(b) {
    const E = -In(b), O = Sn(b.rows, E, E + window.innerHeight) ?? [0, 0], { from: Y } = b.rows[O[0]], { to: Z } = b.rows[O[1]];
    return (ge) => Z1(Yn(ge).rows, Y, Z);
  }
  function Yn(b) {
    let E = ye.views.get(b);
    if (E) return E;
    E = b === ye.began ? { rows: s, packed: h } : { rows: [] }, E.packed ??= ol(E.rows, r, 0, q, C, v, p, x, b);
    const O = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: b, items: r, width: q, look: v, whole: O.top + O.height + rn }), ye.views.set(b, yn(E, ye.anchor)), E;
  }
  function _n() {
    const b = window.scrollY;
    if (!ye && Yt?.y === b) return Yt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [O] = Sn(s, se() + E, se() + E), Y = (ge) => Math.abs(ge.x + ge.w / 2 - q / 2), { index: Z } = Na(s[O], r, q, v).reduce((ge, xe) => Y(xe) < Y(ge) ? xe : ge);
    return { at: Z, y: s[O].top + s[O].height / 2 - se() };
  }
  function bn(b) {
    const E = performance.now();
    if (!ye) {
      const O = _n(), Y = e.offsetTop;
      ye = {
        began: m,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: m,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(qa)
      }, ye.a = Yn(m), clearTimeout(Re), clearTimeout(it), cancelAnimationFrame(me);
    }
    ye.dragged = E - ye.since < Ni, ye.since = E, _ = b, m = Pr(b);
  }
  const In = (b) => X1({
    middle: b.middle,
    y: ye.anchor.y,
    whole: b.whole,
    head: ye.head,
    foot: C ? ye.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Ba(b) {
    const E = ye.dragged && b - ye.since < Ni;
    let O = E ? _ : m;
    if (ye.b && !E) {
      const { a: { size: Y }, b: { size: Z } } = ye;
      if (O > Math.min(Y, Z) && O < Math.max(Y, Z)) {
        const ge = na(ye.a);
        O = wi(ge(m), ge(Y), ge(Z)) < 0.5 ? Y : Z;
      }
    }
    for (Object.assign(ye, W1(ye, O, Math.min(40, b - ye.then), E), { then: b }); ; ) {
      if (!ye.b) {
        const { size: Z, a: ge } = ye;
        if (Z === ge.size) return 0;
        const xe = Z > ge.size ? Math.max(Z, O) : Math.min(Z, O), Ve = bi(ge.size, xe, E ? na(ge) : null);
        if (Ve === null) return 0;
        ye.b = Yn(Ve);
      }
      const Y = wi(ye.size, ye.a.size, ye.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (ye.a = ye.b), ye.b = null;
    }
  }
  function qa() {
    const b = performance.now(), E = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - ye.y) > E) {
      ye.anchor = _n();
      for (const Ot of ye.views.values()) yn(Ot, ye.anchor);
      ye.near = ye.ahead = null;
    } else O !== ye.y && (ye.anchor = { ...ye.anchor, y: ye.anchor.y - (O - ye.y) });
    ye.y = O;
    const Y = Ba(b), { a: Z } = ye, ge = ye.b ?? Z, xe = [Z, ge].map(In), Ve = (Ot) => Ot?.a === Z && Ot.b === ge && Ot.spans.every(([Ht, Dn], Fn) => -xe[Fn] >= Ht && E - xe[Fn] <= Dn);
    Ve(ye.near) ? ye.b && fa(E) : (ye.near = Ve(ye.ahead) ? ye.ahead : $a(Z, ge, E), ye.ahead = null, Hr(ye.near, E), aa());
    const { near: st } = ye, pt = O - ye.head;
    e.classList.add("zooming"), d.glide(st, xe.map((Ot, Ht) => Ot + st.down[Ht]), Y, { width: q, top: pt, vh: E }), ks(xe, Y, pt), !ye.b && ye.size === m && b - ye.since > zm ? Ss() : ye.frame = requestAnimationFrame(qa);
  }
  function $a(b, E, O) {
    const Y = O * 0.4, Z = [b, E].map(In).map((Ve) => [-Ve - Y, O - Ve + Y]), ge = V1(b, E, Z[0], Z[1]), xe = Un(E, 1, ge);
    return b !== E && xe.push(...Un(b, 0, ge)), { a: b, b: E, near: ge, items: r, look: v, down: Z.map(([Ve]) => Ve), spans: Z, signs: xe };
  }
  function Hr(b, E) {
    const [{ down: O }, Y] = [b, E / 2 + E * 0.4], Z = [];
    for (const { index: ge, a: xe, b: Ve } of b.near)
      il(Math.max(xe.w, xe.h, Ve.w, Ve.h) * devicePixelRatio) && Z.push({ s: r[ge].s, away: Math.abs(Ve.y + Ve.h / 2 - O[1] - Y) });
    Ie = null, d.want(Z.sort((ge, xe) => ge.away - xe.away).map(({ s: ge }) => ge));
  }
  function fa(b) {
    if (ye.ahead) return;
    const { a: E, b: O } = ye, Y = O.size > E.size ? 1 / 0 : 0;
    let Z = !1;
    const ge = na(O), xe = bi(O.size, Y, (Ve) => ye.views.has(Ve) ? ge(Ve) : Z ? Y : (Z = !0, ge(Ve)));
    xe !== null && !Z && (ye.ahead = $a(O, Yn(xe), b));
  }
  function aa() {
    for (const { el: b } of ye.signs) b.remove();
    ye.signs = ye.near.signs, e.append(...ye.signs.map(({ el: b }) => b));
  }
  function Un(b, E, O) {
    const Y = /* @__PURE__ */ new Map();
    for (const st of O)
      (E ? st.only >= 0 : st.only < 0) && Y.set(st.index, st);
    const Z = [];
    if (!Y.size) return Z;
    const ge = Math.max(...Y.keys()), xe = Math.min(...Y.keys()), Ve = b.rows.filter((st) => st.to > xe && st.from <= ge);
    for (const st of Ve.flatMap((pt) => zo(pt, r, q, v))) {
      const pt = Y.get(st.at);
      if (!pt) continue;
      const Ot = a.makeHead();
      Ot.classList.add("adrift"), Ee(Ot, st);
      const Ht = E ? pt.b : pt.a;
      Z.push({ el: Ot, box: pt, right: st.x - Ht.x, down: st.top - Ht.top });
    }
    return Z;
  }
  function ks(b, E, O) {
    for (const { el: Y, box: Z, right: ge, down: xe } of ye.signs) {
      const Ve = Z.a.top + b[0], st = Z.a.x + (Z.b.x - Z.a.x) * E + ge, pt = Ve + (Z.b.top + b[1] - Ve) * E + xe + O;
      Y.style.transform = "translate(" + st.toFixed(2) + "px," + pt.toFixed(2) + "px)", Z.only && (Y.style.opacity = G1(Z.only, E).toFixed(3));
    }
  }
  function er() {
    if (ye) {
      cancelAnimationFrame(ye.frame);
      for (const { el: b } of ye.signs) b.remove();
      ye = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Ss() {
    const { a: b, anchor: E } = ye, O = Math.round(ye.head - In(b));
    if (er(), b.rows !== s) {
      for (const [Y, Z] of Array.from(l)) re(Y, Z);
      rt(), u.length = 0, s.length = 0;
      for (const Y of b.rows) {
        s.push(Y);
        for (const Z of zo(Y, r, q, v)) o.push(Z);
      }
      h = b.packed, k = b.whole, te(C);
    }
    if (Pe = null, !z) {
      G = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), Ce = G = window.scrollY, $e = performance.now(), je = 0, Yt = { anchor: E, y: window.scrollY }, pe(), a.laid?.(), he() && ze();
  }
  function tr() {
    ye && (ye.a = Yn(m), Ss());
  }
  async function Ms() {
    const b = ++D;
    U = !0, F({ loading: !0 });
    const E = () => {
      if (!a.readAhead) return r.length;
      const Ve = Sn(s, se(), se() + window.innerHeight * (1 + Do));
      return Ve ? s[Ve[1]].to : 0;
    }, O = [], Y = /* @__PURE__ */ new Map(), Z = () => {
      if (!le || window.scrollY <= 0) return O.length >= E();
      const Ve = bt(), st = Ve.filter((pt) => Y.has(pt.id)).map((pt) => Y.get(pt.id));
      return st.length * 2 > Ve.length && O.length >= Math.max(...st) + 2 * Ue().length;
    };
    let ge = null, xe = !1;
    try {
      do {
        const st = await a.fetchPage(ge);
        if (b !== D) return;
        for (const pt of st.photos) {
          if (le) for (const Ot of pt.m ?? [pt]) Y.set(Ot.id, O.length);
          O.push(pt);
        }
        ge = st.next, qe(st);
      } while (ge !== null && !Z());
      const Ve = le ? bt() : null;
      le = !1, U = !1, S = ge, C = ge === null, Kt(() => {
        r.length = 0;
        for (const st of O) r.push(st);
      }, Ve);
    } catch (Ve) {
      xe = !0, b === D && F({ error: String(Ve) });
    } finally {
      b === D && (xe && (U = !1), F({ loading: !1, count: r.length, exhausted: C, total: T, tiles: A, stacked: L }), xe || Be());
    }
  }
  function Es() {
    if (!z) return;
    const b = e.clientWidth;
    b === q || b <= 0 || (q = b, Kt());
  }
  let Ts = !1, Ut = null, va = 0, En = null, ka = !1;
  function Ha(b, E) {
    const O = e.getBoundingClientRect();
    return { x: b - O.left, y: E - O.top };
  }
  function As(b) {
    En || (En = document.createElement("div"), En.className = "marquee", e.appendChild(En)), En.hidden = !1, En.style.width = b.right - b.left + "px", En.style.height = b.bottom - b.top + "px", En.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function nr() {
    if (!Ut) return;
    const { x: b, y: E } = Ha(Ut.cx, Ut.cy);
    if (!Ut.live) {
      if (Math.abs(b - Ut.ax) < Oi && Math.abs(E - Ut.ay) < Oi) return;
      Ut.live = !0, a.sweepStart(Ut.index === null ? null : r[Ut.index], Ut.index);
    }
    const O = {
      left: Math.min(Ut.ax, b),
      right: Math.max(Ut.ax, b),
      top: Math.min(Ut.ay, E),
      bottom: Math.max(Ut.ay, E)
    };
    As(O), a.sweepMove(Co(s, r, q, O, v).map((Y) => r[Y]));
  }
  function Yr(b) {
    if (tr(), ka = !1, !Ts || b.button !== 0 || b.shiftKey) return;
    const { x: E, y: O } = Ha(b.clientX, b.clientY), Z = Co(s, r, q, { left: E, top: O, right: E, bottom: O }, v);
    Ut = {
      ax: E,
      ay: O,
      cx: b.clientX,
      cy: b.clientY,
      index: Z.length ? Z[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ar), window.addEventListener("pointerup", Ya), window.addEventListener("pointercancel", Ya);
  }
  function ar(b) {
    Ut && (Ut.cx = b.clientX, Ut.cy = b.clientY, !va && (va = requestAnimationFrame(() => {
      va = 0, nr();
    })));
  }
  function Ya(b) {
    if (!Ut) return;
    window.removeEventListener("pointermove", ar), window.removeEventListener("pointerup", Ya), window.removeEventListener("pointercancel", Ya), cancelAnimationFrame(va), va = 0, Ut.cx = b.clientX, Ut.cy = b.clientY, nr();
    const E = Ut.live;
    Ut = null, En && (En.hidden = !0), E && (ka = !0, a.sweepEnd());
  }
  e.addEventListener("pointerdown", Yr);
  function Rs(b) {
    const E = b.target.closest(".tile");
    if (E || !d) return E;
    const { x: O, y: Y } = Ha(b.clientX, b.clientY), [Z] = Co(s, r, q, { left: O, top: Y, right: O, bottom: Y }, v);
    return Z === void 0 ? null : (pe(!0), l.get(Z) ?? null);
  }
  function Ps(b) {
    if (ka) {
      ka = !1;
      return;
    }
    const E = b.target.closest(".day");
    if (E) {
      a.head(o[Number(E.dataset.head)], b);
      return;
    }
    const O = Rs(b);
    if (!O || !e.contains(O)) return;
    const Y = Number(O.dataset.index), Z = r[Y];
    Z && a.activate && a.activate(Z, b, O, Y);
  }
  e.addEventListener("click", Ps);
  function Ur(b) {
    const E = ln.get(b.target.closest(".tile"));
    for (const O of E?.cards ?? []) O.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Ur);
  function Kr(b) {
    const E = a.menu && Rs(b);
    if (!E) return;
    const O = Number(E.dataset.index);
    r[O] && a.menu(r[O], b, E, O);
  }
  e.addEventListener("contextmenu", Kr), window.addEventListener("scroll", be, { passive: !0 });
  let Wr = 0;
  const zs = new ResizeObserver(() => {
    clearTimeout(Wr), Wr = setTimeout(Es, 100);
  });
  zs.observe(e);
  const Gr = new IntersectionObserver(
    (b) => {
      z && b.some((E) => E.isIntersecting) && ze();
    },
    { rootMargin: "0px 0px " + Pi + "px 0px" }
  );
  Gr.observe(t);
  let bo = 3, br = 0;
  function Xr() {
    !a.readAhead || a.sparing || bo-- <= 0 || (Ie = null, d = ym(e, {
      next: (b) => z ? Zt(b) : [],
      colour: Ze,
      arrived: () => {
        d.freshen() && pe();
      },
      idle: Je,
      lost: () => {
        d = null, er(), Kt(), Be(), br = setTimeout(() => {
          Xr(), Be();
        }, Em);
      }
    }));
  }
  return q = e.clientWidth, ze(), Xr(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, E = !1) {
      D++, er(), p = b, x = E, U = !1, le = !1;
      for (const [O, Y] of Array.from(l)) re(O, Y);
      r.length = 0, s.length = 0, rt(), u.length = 0, h = 0, k = 0, Pe = Yt = null, S = null, T = null, A = null, L = null, C = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), pe(), ze();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const E = typeof b == "number" ? b : null;
      E !== T && (T = E, ke(), F({ total: T }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, E] of It) a.fillHead(E, o[b], lt(o[b].at));
      if (a.fill)
        for (const [b, E] of l) a.fill(E, r[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, E = _, O = p, Y = x) {
      const Z = b === v && O === p && Y === x;
      if (!(Z && E === _)) {
        if (Z && (ye || Jt())) {
          bn(E);
          return;
        }
        v = b, _ = E, m = Pr(E), p = O, x = Y, q = e.clientWidth, Kt(), Be();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== z && (z = b, tr(), clearTimeout(it), b && (window.scrollTo(0, G), Es(), pe(!0), de ? this.refresh() : he() ? ze() : Be()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return de = !z, de ? Promise.resolve() : (De = Ms(), De);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return le = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: r[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const E = (Y) => Y.id === b || Y.m?.some((Z) => Z.id === b);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (E(r[O])) return O;
        if (C) return -1;
        const Y = r.length;
        if (await ze(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      ye && (tr(), pe(!0));
      const E = l.get(b);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), Pm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (tr(); b >= h && !C; ) {
        const Z = h;
        if (await ze(), h === Z) break;
      }
      const E = s.find((Z) => Z.to > b);
      if (!E) return null;
      const O = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - O)), pe(!0);
      const Y = l.get(b);
      return Y ? { item: r[b], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: tr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Ts = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const E = D, O = Ca(r, b, p);
      let Y = b;
      for (; Y > 0 && Ca(r, Y - 1, p) === O; ) Y--;
      for (; ; ) {
        const Z = lt(Y), ge = r.length;
        if (C || Y + Z.length < ge - zl) return { from: Y, day: O, items: Z };
        if (await ze(), E !== D || r.length === ge) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, E) {
      return r.slice(Math.min(b, E), Math.max(b, E) + 1);
    },
    destroy() {
      D++, z = !1, e.removeEventListener("click", Ps), e.removeEventListener("pointerover", Ur), e.removeEventListener("contextmenu", Kr), clearTimeout(it), e.removeEventListener("pointerdown", Yr), window.removeEventListener("pointermove", ar), window.removeEventListener("pointerup", Ya), window.removeEventListener("pointercancel", Ya), window.removeEventListener("scroll", be), zs.disconnect(), Gr.disconnect(), clearTimeout(Wr), clearTimeout(Re), clearTimeout(br), cancelAnimationFrame(me), cancelAnimationFrame(R), er(), d?.destroy(), cancelAnimationFrame(va), En?.remove();
    }
  };
}
var Fm = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function ji(e, t) {
  St(t, !0);
  let a = ee(t, "key", 3, ""), r = ee(t, "grouped", 3, ""), s = ee(t, "total", 3, null), o = ee(t, "triage", 3, !1), l = ee(t, "look", 3, "plain"), i = ee(t, "tall", 3, qr), c = ee(t, "active", 3, !0), u = ee(t, "dated", 3, null), d = ee(t, "dates", 3, "above"), h = ee(t, "excludedDirs", 19, () => []), v = ee(t, "selecting", 3, !1), p = ee(t, "selectedKeys", 19, () => []), x = ee(t, "onActivate", 3, () => {
  }), _ = ee(t, "onMenu", 3, null), m = ee(t, "onDay", 3, () => {
  }), k = ee(t, "onOverride", 3, async () => null), S = ee(t, "onExcludeFolder", 3, () => {
  }), T = ee(t, "onState", 3, () => {
  }), A = ee(t, "onSweepStart", 3, () => {
  }), L = ee(t, "onSweepMove", 3, () => {
  }), C = ee(t, "onSweepEnd", 3, () => {
  }), U = /* @__PURE__ */ $(null), q = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(null), R = null, F = "", z = "";
  const G = /* @__PURE__ */ j(() => new Set(p())), B = { null: "exclude", exclude: "include", include: "clear" };
  function de(H) {
    const me = H.toLowerCase().startsWith(Ir.toLowerCase()) ? H.slice(Ir.length + 1) : H;
    return me.length > 64 ? "…" + me.slice(-64) : me;
  }
  function le(H) {
    const me = document.createElement("div");
    me.className = "tile-path", H.appendChild(me);
    const Re = document.createElement("button");
    Re.className = "chip", Re.type = "button", H.appendChild(Re);
    const ae = document.createElement("button");
    ae.className = "dirchip", ae.type = "button", ae.textContent = "Exclude folder", H.appendChild(ae);
  }
  function te(H, me) {
    const Re = H.querySelector(".tile-path");
    Re && (Re.textContent = me.p ? de(me.p) : "");
    const ae = H.querySelector(".dirchip");
    if (ae) {
      const pe = Vc(me.p ?? ""), K = pe !== "" && Rl(h(), pe);
      ae.hidden = pe === "", ae.disabled = K, ae.dataset.state = K ? "exclude" : "none", ae.title = K ? `Already excluded: ${pe}` : `Exclude everything in ${pe}, subfolders too`;
    }
    const _e = H.querySelector(".chip");
    _e && (_e.dataset.state = me.o || "none", _e.textContent = me.o === "exclude" ? "Excluded" : me.o === "include" ? "Kept" : "Exclude this file", _e.title = me.o === "exclude" ? "You excluded this file. Click to keep it" : me.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const Q = /* @__PURE__ */ j(() => d() === "off" ? null : u()), ke = /* @__PURE__ */ j(() => d() === "beside"), se = O1();
  let fe = !0, re = !1;
  function oe() {
    if (fe && n(U).clientWidth > 0) {
      const H = Pr(i());
      se.update(R.itemsBetween(0, 1 / 0), n(U).clientWidth, l(), re, n(Q), n(ke), H), fe = !1;
    }
    return se;
  }
  const Me = (H) => c() ? oe().dayAt(H) : void 0;
  let Oe = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function we() {
    fe = !0, n(Q) && requestIdleCallback(() => {
      n(U) && n(Q) && w(Oe, oe() && re ? se.months() : []);
    });
  }
  let Se = null;
  function Ne(H) {
    const me = H.target.closest(".tile");
    if (!me || H.ctrlKey || H.altKey || H.metaKey) return;
    const Re = Number(me.dataset.index);
    if (H.key === "Tab" && H.shiftKey) {
      n(D).tabIndex = -1, setTimeout(() => n(D).tabIndex = 0);
      return;
    }
    if (H.key === "Enter" || H.key === " " && v()) {
      H.preventDefault(), H.repeat || x()(R.at(Re).item, me, Re, H.shiftKey);
      return;
    }
    const ae = oe().step(Re, H.key, window.innerHeight - n(U).offsetTop, Se);
    ae && (H.preventDefault(), Se = ae.goal, ae.at !== Re && We(ae.at));
  }
  async function We(H) {
    ve(H), R.at(H).tile || await R.walkTo(H), R.focus(H);
  }
  function ve(H) {
    const { top: me, height: Re, lead: ae } = se.rowOf(H), _e = me - ae, pe = Re + ae, K = v() ? 78 : 14, he = _e + pe + n(U).offsetTop + K - window.innerHeight;
    window.scrollY > _e ? window.scrollTo(0, _e) : window.scrollY < he && window.scrollTo(0, he);
  }
  function Te() {
    R.finishZoom();
    const H = oe().firstBelow(window.scrollY);
    H >= 0 && We(H);
  }
  function V(H) {
    const me = H.target.closest(".tile"), Re = me && R.at(Number(me.dataset.index)).item;
    if (!Re) return;
    const ae = Re.d ? Oa(Re.d) : "No date";
    me.setAttribute("role", "button"), me.setAttribute("aria-label", Re.n > 1 ? `${ae}, stack of ${Re.n}` : ae);
  }
  function ie() {
    n(D).tabIndex = 0, n(D).addEventListener("focus", Te), n(U).addEventListener("keydown", Ne), n(U).addEventListener("pointerdown", () => Se = null), n(U).addEventListener("focusin", V);
  }
  function He(H) {
    const me = document.createElement("span");
    me.className = "tick", H.appendChild(me);
  }
  function nt(H, me) {
    H.dataset.selected = n(G).has(lo(me)) ? "on" : "off";
  }
  function et() {
    const H = document.createElement("div");
    H.className = "day", H.setAttribute("role", "heading"), H.setAttribute("aria-level", "2");
    const me = document.createElement("button");
    me.type = "button", me.className = "day-name", me.tabIndex = -1;
    const Re = document.createElement("button");
    return Re.type = "button", Re.className = "day-all", Re.tabIndex = -1, H.append(me, Re), H;
  }
  function Ie(H, me, Re, ae) {
    const _e = xf(me, Re);
    H.replaceChildren(...["date", "weekday", "month", "year"].map((pe) => {
      const K = document.createElement("span");
      return K.className = pe, K.textContent = _e[pe], K;
    })), H.classList.toggle("first", Re), H.classList.toggle("leads", ae);
  }
  function at(H, { day: me, month: Re, w: ae, beside: _e, leads: pe }, K) {
    H.classList.toggle("beside", _e === !0);
    const [he, Ge] = H.children;
    _e ? Ie(he, me, Re, pe) : he.replaceChildren(...kf(me, Re, ae).flatMap(([ze, qe], Ye) => {
      const ut = document.createElement("strong");
      return ut.textContent = ze, [Ye ? " · " : "", ut, qe && " " + qe];
    }));
    const Be = me ? Oa(me) : "No date";
    he.title = v() || !me ? "" : `See only ${Be}`;
    const Je = v() ? K.filter((ze) => n(G).has(lo(ze))).length : 0, De = Je ? Je === K.length ? "all" : "some" : "none";
    Ge.dataset.state = De, Ge.title = De === "all" ? "Deselect the whole day" : "Select the whole day", Ge.setAttribute("aria-label", `Select the whole day, ${Be}`), Ge.setAttribute("aria-pressed", De === "some" ? "mixed" : String(De === "all"));
  }
  mn(() => (R = Dm(n(U), n(q), {
    fetchPage: (H) => t.fetchPage(H),
    thumbHash: Wc,
    average: vv,
    readAhead: !o(),
    sparing: kn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : He,
    fill: o() ? te : nt,
    look: an(() => l()),
    tall: an(() => i()),
    order: an(() => n(Q)),
    beside: an(() => n(ke)),
    makeHead: et,
    fillHead: at,
    head: ({ day: H, at: me }, Re) => {
      Re.target.closest(".day-all, .day-name") && m()(H, me);
    },
    laid: we,
    menu: _() ? (H, me, Re, ae) => {
      me.preventDefault(), _()(H, Re, ae, me.clientX, me.clientY);
    } : null,
    onState: (H) => {
      re = H.exhausted ?? re, we(), T()(H);
    },
    sweepStart: (H, me) => A()(H, me),
    sweepMove: (H) => L()(H),
    sweepEnd: () => C()(),
    activate: async (H, me, Re, ae) => {
      if (me.target.closest(".dirchip")) {
        S()(H);
        return;
      }
      if (!me.target.closest(".chip")) {
        x()(H, Re, ae, me.shiftKey);
        return;
      }
      const _e = B[H.o ?? "null"];
      H.o = await k()(H, _e), te(Re, H);
    }
  }), F = a(), z = r(), R.setSweeping(v()), R.setActive(c()), o() || ie(), () => R?.destroy())), Pt(() => {
    R?.setSweeping(v());
  }), Pt(() => {
    const H = a(), me = r(), Re = s(), ae = c(), _e = l(), pe = i(), K = n(Q), he = n(ke);
    R && (R.setActive(ae), ae && (fe = !0, H !== F ? (F = H, w(Oe, []), R.setLook(_e, pe), R.reset(K, he)) : (R.setLook(_e, pe, K, he), me !== z && R.regroup()), z = me, Re !== null && R.setTotal(Re)));
  });
  function ot() {
    R?.finishZoom();
  }
  function ct(H) {
    return R?.walkTo(H);
  }
  function it() {
    return R?.refresh();
  }
  function yt(H) {
    return R?.at(H);
  }
  function Ce(H) {
    R?.focus(H);
  }
  async function $e(H) {
    return await R?.indexOf(H) ?? -1;
  }
  function je(H) {
    R?.flash(H);
  }
  function tt(H, me) {
    return R?.itemsBetween(H, me) ?? [];
  }
  async function Xe(H) {
    return await R?.dayAround(H) ?? { from: H, day: null, items: [] };
  }
  let Ze = "";
  Pt(() => {
    const H = h().join(`
`);
    !R || H === Ze || (Ze = H, R.refill());
  });
  let mt = null, Ct = !1;
  Pt(() => {
    const H = p(), me = v();
    !R || H === mt && me === Ct || (mt = H, Ct = me, R.refill());
  });
  var It = {
    finishZoom: ot,
    walkTo: ct,
    refresh: it,
    tileAt: yt,
    focusTile: Ce,
    indexOf: $e,
    flash: je,
    itemsBetween: tt,
    dayAround: Xe
  }, W = Fm();
  At("resize", nn, () => fe = !0);
  var ne = Ke(W);
  {
    var Ae = (H) => {
      {
        let me = /* @__PURE__ */ j(() => !c());
        B1(H, {
          dayAt: Me,
          get months() {
            return n(Oe);
          },
          get hidden() {
            return n(me);
          }
        });
      }
    };
    J(ne, (H) => {
      n(Q) && H(Ae);
    });
  }
  var Ee = g(ne, 2);
  Mn(Ee, (H) => w(D, H), () => n(D));
  var rt = g(Ee, 2);
  let lt;
  var Qe = f(rt);
  return Mn(Qe, (H) => w(q, H), () => n(q)), Mn(rt, (H) => w(U, H), () => n(U)), I(() => {
    ce(Ee, "hidden", !c()), lt = Fe(rt, 1, "canvas", null, lt, { selecting: v() }), ce(rt, "hidden", !c());
  }), y(e, W), Mt(It);
}
const vu = "photos.stack", Bi = { on: !0, level: null };
function jm(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Bi };
  }
  return t === null || typeof t != "object" ? { ...Bi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Bm() {
  return jm(localStorage.getItem(vu));
}
function qi({ on: e, level: t }) {
  const a = { on: e, level: t };
  return localStorage.setItem(vu, JSON.stringify(a)), a;
}
function qm(e, t) {
  return e.level === null || t.some((a) => a.value === e.level) ? e : { ...e, level: null };
}
function Hi(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Hm = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ym = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Um = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Km = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Wm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Gm = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Xm = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Vm = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Zm = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Jm(e, t) {
  St(t, !0);
  let a = ee(t, "rows", 19, () => []), r = ee(t, "rules", 19, () => []), s = ee(t, "root", 3, null), o = ee(t, "picked", 3, null), l = ee(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ j(() => t.screen.rule !== !1);
  function c(x) {
    const _ = t.screen.id === 0 && r().find((m) => m.predicate === x.key)?.term;
    return _ ? no(_) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ j(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Zc(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Bn(), v = Ke(h);
  {
    var p = (x) => {
      var _ = Zm(), m = f(_), k = f(m), S = f(k);
      {
        var T = (D) => {
          var R = Hm();
          y(D, R);
        };
        J(S, (D) => {
          n(i) && D(T);
        });
      }
      var A = g(S), L = f(A), C = g(A, 3);
      {
        var U = (D) => {
          var R = Ym(), F = f(R);
          I(() => N(F, t.screen.heading[1])), y(D, R);
        };
        J(C, (D) => {
          t.screen.heading[1] && D(U);
        });
      }
      var q = g(m);
      ht(q, 21, a, oa, (D, R, F) => {
        const z = /* @__PURE__ */ j(() => n(u).get(n(R).key));
        var G = Vm();
        let B;
        var de = f(G);
        {
          var le = (ve) => {
            const Te = /* @__PURE__ */ j(() => l().has(n(R).key));
            var V = Km(), ie = f(V);
            let He;
            var nt = f(ie);
            {
              var et = (Ie) => {
                var at = Um();
                y(Ie, at);
              };
              J(nt, (Ie) => {
                n(Te) && Ie(et);
              });
            }
            I(
              (Ie) => {
                He = Fe(ie, 1, "check svelte-1v3p82v", null, He, { on: n(Te) }), ce(ie, "aria-checked", n(Te)), ce(ie, "aria-label", `Tick ${Ie ?? ""}`);
              },
              [() => c(n(R))]
            ), X("click", ie, (Ie) => {
              Ie.stopPropagation(), t.oncheck(n(R), F, Ie.shiftKey);
            }), y(ve, V);
          };
          J(de, (ve) => {
            n(i) && ve(le);
          });
        }
        var te = g(de), Q = f(te), ke = f(Q);
        {
          var se = (ve) => {
            var Te = Wm(), V = f(Te);
            I(() => {
              ce(Te, "aria-label", d[n(z)]), ce(V, "d", n(z) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ve, Te);
          };
          J(ke, (ve) => {
            n(z) && ve(se);
          });
        }
        var fe = g(Q, 2);
        {
          var re = (ve) => {
            var Te = Gm(), V = f(Te);
            I(
              (ie) => {
                ce(Te, "aria-pressed", o() === n(R).key), N(V, ie);
              },
              [() => c(n(R))]
            ), y(ve, Te);
          }, oe = (ve) => {
            var Te = tn();
            I((V) => N(Te, V), [() => c(n(R))]), y(ve, Te);
          };
          J(fe, (ve) => {
            t.screen.sheet !== !1 ? ve(re) : ve(oe, -1);
          });
        }
        var Me = g(te), Oe = f(Me), we = g(Me), Se = f(we), Ne = g(we);
        {
          var We = (ve) => {
            var Te = Xm(), V = f(Te);
            I(() => N(V, n(R).detail ?? "")), y(ve, Te);
          };
          J(Ne, (ve) => {
            t.screen.heading[1] && ve(We);
          });
        }
        I(
          (ve, Te) => {
            B = Fe(G, 1, "svelte-1v3p82v", null, B, {
              picked: o() === n(R).key,
              clickable: t.screen.sheet !== !1
            }), Fe(Q, 1, `mark ${n(z) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(Q, "title", d[n(z)] ?? ""), N(Oe, ve), N(Se, Te);
          },
          [() => vt(n(R).paths), () => Hn(n(R).bytes)]
        ), X("click", G, () => t.onpick(n(R))), y(D, G);
      }), I(() => N(L, t.screen.heading[0] ?? "")), y(x, _);
    };
    J(v, (x) => {
      a().length && x(p);
    });
  }
  y(e, h), Mt();
}
zt(["click"]);
var Qm = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), $m = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), e0 = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), t0 = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Yi(e, t) {
  St(t, !0);
  let a = ee(t, "error", 3, !1), r = ee(t, "action", 3, null), s = ee(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  mn(() => (c(), i));
  var u = t0();
  let d;
  var h = f(u);
  {
    var v = (T) => {
      var A = Qm();
      y(T, A);
    };
    J(h, (T) => {
      a() && T(v);
    });
  }
  var p = g(h, 2), x = f(p), _ = g(p, 2);
  {
    var m = (T) => {
      var A = $m(), L = f(A);
      I(() => N(L, r().label)), X("click", A, () => {
        r().run(), s()();
      }), y(T, A);
    };
    J(_, (T) => {
      r() && T(m);
    });
  }
  var k = g(_, 2);
  {
    var S = (T) => {
      var A = e0();
      X("click", A, () => s()()), y(T, A);
    };
    J(k, (T) => {
      a() && T(S);
    });
  }
  sn(u, (T) => on?.(T)), I(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), N(x, t.text);
  }), At("pointerenter", u, i), At("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), da(1, u, () => to, () => ({ duration: 180 })), da(2, u, () => to, () => ({ duration: 120 })), y(e, u), Mt();
}
zt(["focusin", "focusout", "click"]);
var n0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), a0 = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), r0 = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), s0 = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), o0 = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), l0 = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), i0 = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), c0 = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), u0 = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), d0 = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), f0 = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function v0(e, t) {
  St(t, !0);
  let a = ee(t, "version", 3, 0), r = ee(t, "excludedDirs", 19, () => []), s = ee(t, "picked", 3, null), o = ee(t, "busy", 3, !1), l = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(c, new Set(n(c)).add(k), !0);
    const S = await t.onload(k), T = new Map(n(l)), A = new Set(n(u));
    S ? (T.set(k, S), A.delete(k)) : A.add(k), w(l, T, !0), w(u, A, !0), w(c, new Set([...n(c)].filter((L) => L !== k)), !0);
  }
  function h(k) {
    if (n(i).has(k)) {
      w(i, new Set([...n(i)].filter((S) => S !== k)), !0);
      return;
    }
    w(i, new Set(n(i)).add(k), !0), n(l).has(k) || d(k);
  }
  let v = -1;
  Pt(() => {
    const k = a();
    if (k !== v) {
      v = k, n(i).has(t.root) || w(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const p = /* @__PURE__ */ j(() => {
    const k = [], S = (C, U, q, D, R, F) => {
      const z = n(l).get(C), G = n(i).has(C);
      if (k.push({
        key: C,
        name: U,
        depth: q,
        paths: D,
        bytes: R,
        deeper: F,
        expanded: G,
        here: z?.here ?? null,
        truncated: !!z?.truncated,
        loading: n(c).has(C),
        failed: n(u).has(C),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Rl(r(), C)
      }), !(!G || !z))
        for (const B of z.children)
          S(B.path, B.name, q + 1, B.paths, B.bytes, B.deeper);
    }, T = n(l).get(t.root), A = T ? T.children.reduce((C, U) => C + U.paths, 0) + T.here.paths : 0, L = T ? T.children.reduce((C, U) => C + U.bytes, 0) + T.here.bytes : 0;
    return S(t.root, t.root, 0, A, L, !0), k;
  }), x = 8;
  var _ = f0(), m = g(f(_), 2);
  ht(m, 17, () => n(p), (k) => k.key, (k, S) => {
    var T = d0(), A = Ke(T);
    let L;
    var C = f(A);
    let U;
    var q = g(C, 2);
    {
      var D = (we) => {
        var Se = a0(), Ne = f(Se);
        {
          var We = (Te) => {
            var V = tn("…");
            y(Te, V);
          }, ve = (Te) => {
            var V = n0(), ie = f(V);
            I(() => ce(ie, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Te, V);
          };
          J(Ne, (Te) => {
            n(S).loading ? Te(We) : Te(ve, -1);
          });
        }
        I(() => {
          ce(Se, "aria-expanded", n(S).expanded), ce(Se, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(Se, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", Se, () => h(n(S).key)), y(we, Se);
      }, R = (we) => {
        var Se = r0();
        y(we, Se);
      };
      J(q, (we) => {
        n(S).deeper ? we(D) : we(R, -1);
      });
    }
    var F = g(q, 2);
    {
      var z = (we) => {
        var Se = s0(), Ne = f(Se);
        I(() => N(Ne, n(S).key)), y(we, Se);
      }, G = (we) => {
        var Se = o0(), Ne = f(Se);
        I(() => {
          ce(Se, "title", `Show the kept files in ${n(S).key ?? ""}`), N(Ne, n(S).name);
        }), X("click", Se, () => t.onpick(n(S))), y(we, Se);
      };
      J(F, (we) => {
        n(S).depth === 0 ? we(z) : we(G, -1);
      });
    }
    var B = g(F, 2), de = f(B), le = g(B, 2), te = f(le), Q = g(le, 2), ke = f(Q);
    {
      var se = (we) => {
        var Se = l0();
        I(() => {
          Se.disabled = o() || n(S).excluded, ce(Se, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(Se, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", Se, () => t.onexclude(n(S))), y(we, Se);
      };
      J(ke, (we) => {
        n(S).depth > 0 && we(se);
      });
    }
    var fe = g(A, 2);
    {
      var re = (we) => {
        var Se = i0();
        let Ne;
        I((We) => Ne = Dt(Se, "", Ne, We), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, x) * 11 + 24}px`
          })
        ]), y(we, Se);
      }, oe = (we) => {
        var Se = c0();
        let Ne;
        var We = f(Se);
        I(
          (ve, Te, V) => {
            Ne = Dt(Se, "", Ne, ve), N(We, `${Te ?? ""} files directly inside · ${V ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, x) * 11 + 24}px`
            }),
            () => vt(n(S).here.paths),
            () => Hn(n(S).here.bytes)
          ]
        ), y(we, Se);
      };
      J(fe, (we) => {
        n(S).expanded && n(S).failed ? we(re) : n(S).expanded && n(S).here && n(S).here.paths > 0 && we(oe, 1);
      });
    }
    var Me = g(fe, 2);
    {
      var Oe = (we) => {
        var Se = u0();
        let Ne;
        I((We) => Ne = Dt(Se, "", Ne, We), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, x) * 11 + 24}px`
          })
        ]), y(we, Se);
      };
      J(Me, (we) => {
        n(S).truncated && we(Oe);
      });
    }
    I(
      (we, Se, Ne) => {
        L = Fe(A, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), U = Dt(C, "", U, we), N(de, Se), N(te, Ne);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, x) * 11}px` }),
        () => vt(n(S).paths),
        () => Hn(n(S).bytes)
      ]
    ), y(k, T);
  }), y(e, _), Mt();
}
zt(["click"]);
var h0 = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), g0 = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), p0 = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), m0 = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), _0 = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), b0 = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), w0 = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
        setting back. The default is the studio's own for everything upstream has a control for,
        and this build's for the nine it has not — the saturation, the count pane's height, the
        three placement numbers, and then the control fill, the control text and that pane's own
        ground and ink. The two buttons at the bottom move the whole material at once.</p> <!> <p class="note svelte-1hh0fwb"> </p> <button class="ghost flip svelte-1hh0fwb"> </button> <!> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Blur edge</h2> <p class="note svelte-1hh0fwb">Upstream chooses per pixel between a sharp and a pre-blurred copy of the backdrop.
          One backdrop filter cannot vary across a pane, so what this switches is the same
          question about the same two images: on, the rim lenses the blurred backdrop; off, it
          lenses the sharp one and the blur that follows softens the result.</p> <div><label class="check svelte-1hh0fwb"><input type="checkbox"/> <span class="name svelte-1hh0fwb">Blur at the edge</span></label> <!></div></section> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Not here</h2> <p class="note svelte-1hh0fwb">Controls its editor has that a header has nowhere to put.</p> <ul class="absent svelte-1hh0fwb"></ul></section> <section class="export svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Export</h2> <p class="note svelte-1hh0fwb">Paste this back into the conversation to have it become the shipped material. Studio
          defaults puts the nine settings upstream has no control for — the saturation, the count
          pane's height, the three placement numbers, the control fill, the control text and the
          count's own two colours — back to what ships, there being nothing else for them to go
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), y0 = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function x0(e, t) {
  St(t, !0);
  const a = "photos.glass", r = [
    {
      title: "Refraction",
      note: "The displacement map: how wide the bevel is, how hard it bends, and how far red goes past blue. Thickness is capped at a bar-height's worth of band — about 22px on a 56px bar — because a rim as deep as the pane is not a rim, it is a lens, and it smears the text. Past that the slider moves and the pane does not.",
      rows: [
        ["refThickness", "Thickness", 1, 80, 0.01],
        ["refFactor", "IOR", 1, 4, 0.01],
        ["refDispersion", "Dispersion", 0, 50, 0.01]
      ]
    },
    {
      title: "Fresnel",
      note: "The flat rim. Range is the band's width, hardness is how much of it is a soft edge, factor is how bright.",
      rows: [
        ["refFresnelRange", "Range", 0, 100, 0.01],
        ["refFresnelHardness", "Hardness", 0, 100, 0.01],
        ["refFresnelFactor", "Factor", 0, 100, 0.01]
      ]
    },
    {
      title: "Glare",
      note: "The angular rim, read off the surface normal: two opposite lobes, the far one dimmed by Opposite, and a dark notch at each of the two corners between them. Angle turns the pair; at the shipped -45 the notches sit top-right and bottom-left. Convergence is the exponent the lobe is taken to, so low is a rim lit the whole way round and high is two hot corners.",
      rows: [
        ["glareRange", "Range", 0, 100, 0.01],
        ["glareHardness", "Hardness", 0, 100, 0.01],
        ["glareFactor", "Factor", 0, 120, 0.01],
        ["glareConvergence", "Convergence", 0, 100, 0.01],
        ["glareOppositeFactor", "Opposite", 0, 100, 0.01],
        ["glareAngle", "Angle", -180, 180, 0.01]
      ]
    },
    {
      title: "Blur",
      note: "Studio opens on 1, which is a clear pane. Everything under this header is a photograph, so what ships is 18.",
      rows: [["blurRadius", "Radius", 1, 200, 1]]
    },
    {
      title: "Saturation",
      note: "Not upstream's — its shader has no saturation term at all, and this was a literal 200% in the stylesheet with a second 170% on the panels until it was asked what it was for. It multiplies the chroma of whatever photograph is behind the pane, so past a point the header stops being glass over a photograph and becomes a more colourful copy of one. 100 leaves the backdrop its own colour. The panels take this same number — saturation is not a depth. No studio value, so the default is what ships.",
      rows: [["saturation", "Amount", 0, 300, 1]]
    },
    {
      title: "Shadow",
      note: "Y is upstream's sign — negative puts the shadow below the pane. Scroll before judging any of these: the bar and the count carry none of their shadow until a photograph is under them, all of it once one has passed under the whole pane, and the four numbers here only say what the whole of it is.",
      rows: [
        ["shadowExpand", "Expand", 2, 100, 0.01],
        ["shadowFactor", "Factor", 0, 100, 0.01],
        ["shadowX", "Offset X", -20, 20, 0.01],
        ["shadowY", "Offset Y", -20, 20, 0.01]
      ]
    },
    {
      title: "Shape",
      note: "Radius in pixels, clamped by the browser to half the shorter side — on a 56px bar anything past 28 is the same capsule. Roundness is the superellipse exponent: 2 is the ordinary circular corner, 4 is a squircle, 7 is nearly square. CSS takes the logarithm of it rather than the exponent, so the painted corner and the one the map refracts are the same corner.",
      rows: [
        ["shapeRadius", "Radius", 1, 100, 0.1],
        ["shapeRoundness", "Roundness", 2, 7, 0.01]
      ]
    },
    {
      title: "Count height",
      note: "The only size in this material, and it belongs to the count pane alone: the bar is as tall as the pills in it and grows when the chips wrap, but the count holds one number and nothing that has to fit beside it. It ships at the bar's own 56, so the two start level; below that it centres against the bar, above it the whole header grows. The floor is 30 — the height of the sort, Filters and Triage pills themselves, which is as short as a pane holding a line of text can honestly be. No studio value — its shapeHeight sizes a demo blob, so the default is what ships.",
      rows: [["tallyHeight", "Height", 30, 160, 1]]
    },
    {
      title: "Placement",
      note: "Where the bar sits and where the photographs start under it. Top and Sides are the bar's own margins and nothing else's, kept as separate numbers because only the top has a photograph scrolling under it. Sides is one number for both edges because the bar is centred, and at the shipped 650 the margin it opens on the left is where the count pane lives — hung off the bar rather than in the row with it, so what is centred in the window is the bar and not the pair. The grid keeps its own 14px from the left, right and bottom of the window whatever Sides says: pulling the floating bar in from the edge is a judgement about the bar, and dragging every photograph sideways with it is not what that judgement was about. Page top is the gap between the bar's bottom edge and the first row of tiles, and it ships at 14 — the same as the grid's own inset, so the space it keeps under the header is the space it keeps from every other edge. So two of these move the photographs and both move them down: Top, because the tiles follow the bar rather than sliding under it, and Page top, because that is what it is for. Sides moves the bar and the count alone. Its slider ends at half this window's width and re-scales when you drag the window, but the bar stops shrinking at 560px and the margin gives way instead, so the last of that range does nothing here. No studio value — its editor's shape controls size a demo blob, so the default is what ships.",
      rows: [
        ["headerTop", "Top", 0, 300, 1],
        ["headerSide", "Sides", 0, (z) => Math.floor(z / 2), 1],
        ["pageTop", "Page top", 0, 300, 1]
      ]
    }
  ], s = {
    tint: {
      title: "Tint",
      note: "Studio's own control, and it opens at alpha 0 — a clear pane, with nothing under the text. This one is per theme, because which way the ground has to move is what the palette decides about this material. It is the bar alone; the panels that drop out of it and the count each have their own, below."
    },
    sheet: {
      title: "Panel tint",
      note: "The ground under the Sort, Filters and Stacks panels and behind the stack overlay. Frosted rather than clear: a panel of small text needs the photograph gone from under it, so this is dark in the dark theme where the bar's tint is clear. No studio value — the default is what ships."
    },
    control: {
      title: "Control fill",
      note: "The pill behind each button in the bar. This is the way out of a transparent pane: put the ground under the words rather than under the whole bar, and the photograph stays visible between them. Hover and open are washes laid over this, so a fill you make solid stays solid. No studio value — the default is what ships."
    },
    ink: {
      title: "Control text",
      note: "Everything written on the bar and its panels: the label colours are fractions of it, so this one number moves them all. The count is written in its own, below. No studio value — the default is what ships."
    },
    tally: {
      title: "Count tint",
      note: "The ground behind the number, which the bar's tint no longer decides. It is the one pane up there that is an answer rather than a control, and the tint that reads under five pills is not necessarily the one a five-digit number wants behind it. Ships equal to the bar's, so the header does not change until you move this."
    },
    tallyInk: {
      title: "Count text",
      note: "The number, the word beside it and the spinner's label, all of them fractions of this one. Separate from the control text because a ground you can move on its own is a ground whose ink has to move with it. No studio value — the default is what ships."
    }
  }, o = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], l = [
    [
      "renderer, language, Show Step",
      "editor plumbing — this has one renderer and no step view"
    ],
    [
      "bgType",
      "its demo owns its backdrop; here the backdrop is the grid"
    ],
    [
      "shapeWidth, shapeHeight",
      "the bar is sized by its contents and the window; the count pane's own height, and where the row sits in that window, are above"
    ],
    [
      "mergeRate, showShape1, springSizeFactor",
      "the two-blob demo, which is one pane here"
    ]
  ];
  let i = /* @__PURE__ */ $(Tt(Pf())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Tt(El())), h = /* @__PURE__ */ $(Tt(window.innerWidth));
  const v = (z) => n(d) === "light" ? z.light : z.dark, p = (z) => z in or ? or : za, x = (z) => `rgba(${z.r}, ${z.g}, ${z.b}, ${z.a})`, _ = /* @__PURE__ */ j(() => JSON.stringify(n(i), null, 2));
  mn(() => {
    const z = localStorage.getItem(a);
    if (z)
      try {
        w(i, Eo(JSON.parse(z)), !0);
        return;
      } catch {
      }
    kl();
  });
  function m(z) {
    w(i, Eo({ ...n(i), ...z }), !0), localStorage.setItem(a, JSON.stringify(n(i))), w(u, !1);
  }
  function k(z) {
    w(i, Eo(z), !0), localStorage.setItem(a, JSON.stringify(n(i))), w(u, !1);
  }
  function S(z) {
    m({ [z]: p(z)[z] });
  }
  function T() {
    w(d, Tl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(_)), w(u, !0);
  }
  var L = y0();
  let C;
  var U = f(L), q = g(f(U), 4), D = f(q), R = g(U, 2);
  {
    var F = (z) => {
      var G = w0();
      {
        const He = (et, Ie = Lt, at = Lt, ot = Lt) => {
          var ct = h0();
          let it;
          I(() => {
            it = Fe(ct, 1, "undo svelte-1hh0fwb", null, it, { idle: !at() }), ce(ct, "aria-label", `Reset ${Ie() ?? ""}`);
          }), X("click", ct, function(...yt) {
            ot()?.apply(this, yt);
          }), y(et, ct);
        };
        var B = g(f(G), 2);
        ht(B, 17, () => r, oa, (et, Ie) => {
          var at = p0(), ot = f(at), ct = f(ot), it = g(ot, 2), yt = f(it), Ce = g(it, 2);
          ht(Ce, 17, () => n(Ie).rows, oa, ($e, je) => {
            var tt = /* @__PURE__ */ j(() => dr(n(je), 5));
            let Xe = () => n(tt)[0], Ze = () => n(tt)[1], mt = () => n(tt)[2], Ct = () => n(tt)[3], It = () => n(tt)[4];
            const W = /* @__PURE__ */ j(() => n(i)[Xe()] !== p(Xe())[Xe()]), ne = /* @__PURE__ */ j(() => typeof Ct() == "function" ? Ct()(n(h)) : Ct());
            var Ae = g0();
            let Ee;
            var rt = f(Ae), lt = f(rt), Qe = g(rt, 2), H = g(Qe, 2), me = g(H, 2);
            He(me, Ze, () => n(W), () => () => S(Xe())), I(() => {
              Ee = Fe(Ae, 1, "row svelte-1hh0fwb", null, Ee, { moved: n(W) }), N(lt, Ze()), ce(Qe, "min", mt()), ce(Qe, "max", n(ne)), ce(Qe, "step", It()), ce(Qe, "aria-label", Ze()), Pa(Qe, n(i)[Xe()]), ce(H, "min", mt()), ce(H, "max", n(ne)), ce(H, "step", It()), ce(H, "aria-label", `${Ze() ?? ""} value`), Pa(H, n(i)[Xe()]);
            }), X("input", Qe, (Re) => m({ [Xe()]: Number(Re.currentTarget.value) })), X("input", H, (Re) => m({ [Xe()]: Number(Re.currentTarget.value) })), y($e, Ae);
          }), I(() => {
            N(ct, n(Ie).title), N(yt, n(Ie).note);
          }), y(et, at);
        });
        var de = g(B, 2), le = f(de), te = g(de, 2), Q = f(te), ke = g(te, 2);
        ht(ke, 17, () => Rf, oa, (et, Ie) => {
          const at = /* @__PURE__ */ j(() => v(n(Ie))), ot = /* @__PURE__ */ j(() => n(i)[n(at)]), ct = /* @__PURE__ */ j(() => n(Ie).base[n(at)]);
          var it = _0(), yt = f(it), Ce = f(yt), $e = g(Ce), je = f($e), tt = g(yt, 2), Xe = f(tt), Ze = g(tt, 2);
          ht(Ze, 17, () => o, oa, (W, ne) => {
            var Ae = /* @__PURE__ */ j(() => dr(n(ne), 3));
            let Ee = () => n(Ae)[0], rt = () => n(Ae)[1], lt = () => n(Ae)[2];
            const Qe = /* @__PURE__ */ j(() => n(ot)[Ee()] !== n(ct)[Ee()]);
            var H = m0();
            let me;
            var Re = f(H), ae = f(Re), _e = g(Re, 2), pe = g(_e, 2), K = g(pe, 2);
            He(K, rt, () => n(Qe), () => () => m({
              [n(at)]: { ...n(ot), [Ee()]: n(ct)[Ee()] }
            })), I(() => {
              me = Fe(H, 1, "row svelte-1hh0fwb", null, me, { moved: n(Qe) }), N(ae, rt()), ce(_e, "max", lt()), ce(_e, "step", lt() === 1 ? 0.01 : 1), ce(_e, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${rt() ?? ""}`), Pa(_e, n(ot)[Ee()]), ce(pe, "max", lt()), ce(pe, "step", lt() === 1 ? 0.01 : 1), ce(pe, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${rt() ?? ""} value`), Pa(pe, n(ot)[Ee()]);
            }), X("input", _e, (he) => m({
              [n(at)]: {
                ...n(ot),
                [Ee()]: Number(he.currentTarget.value)
              }
            })), X("input", pe, (he) => m({
              [n(at)]: {
                ...n(ot),
                [Ee()]: Number(he.currentTarget.value)
              }
            })), y(W, H);
          });
          var mt = g(Ze, 2);
          let Ct;
          var It = f(mt);
          I(
            (W, ne) => {
              N(Ce, `${s[n(Ie).dark].title ?? ""} `), N(je, n(d)), N(Xe, s[n(Ie).dark].note), Ct = Dt(mt, "", Ct, W), N(It, ne);
            },
            [
              () => ({ background: x(n(ot)) }),
              () => x(n(ot))
            ]
          ), y(et, it);
        });
        var se = g(ke, 2), fe = g(f(se), 4);
        let nt;
        var re = f(fe), oe = f(re), Me = g(re, 2);
        He(Me, () => "Blur at the edge", () => n(i).blurEdge !== or.blurEdge, () => () => S("blurEdge"));
        var Oe = g(se, 2), we = g(f(Oe), 4);
        ht(we, 21, () => l, oa, (et, Ie) => {
          var at = /* @__PURE__ */ j(() => dr(n(Ie), 2));
          let ot = () => n(at)[0], ct = () => n(at)[1];
          var it = b0(), yt = f(it), Ce = f(yt), $e = g(yt);
          I(() => {
            N(Ce, ot()), N($e, ` — ${ct() ?? ""}`);
          }), y(et, it);
        });
        var Se = g(Oe, 2), Ne = g(f(Se), 4), We = f(Ne), ve = g(We, 2), Te = g(ve, 2), V = f(Te), ie = g(Ne, 2);
        I(() => {
          N(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(Q, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), nt = Fe(fe, 1, "row toggle svelte-1hh0fwb", null, nt, { moved: n(i).blurEdge !== or.blurEdge }), cf(oe, n(i).blurEdge), N(V, n(u) ? "Copied" : "Copy"), Pa(ie, n(_));
        }), X("click", te, T), X("change", oe, (et) => m({ blurEdge: et.currentTarget.checked })), X("click", We, () => k(za)), X("click", ve, () => k(or)), X("click", Te, A);
      }
      y(z, G);
    };
    J(R, (z) => {
      n(c) && z(F);
    });
  }
  I(() => {
    C = Fe(L, 1, "tuner svelte-1hh0fwb", null, C, { folded: !n(c) }), ce(q, "title", n(c) ? "Fold away" : "Open"), N(D, n(c) ? "–" : "+");
  }), Ic("innerWidth", (z) => w(h, z, !0)), X("click", q, () => w(c, !n(c))), y(e, L), Mt();
}
zt(["click", "input", "change"]);
function jo(e, t, a, r) {
  const s = e + t;
  return s < 0 || s >= a && r ? null : s;
}
var k0 = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), S0 = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), M0 = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), E0 = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), T0 = /* @__PURE__ */ M("<h2> </h2>"), A0 = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), R0 = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), P0 = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), z0 = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), C0 = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), L0 = /* @__PURE__ */ M("<!> <!> <!>", 1), O0 = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), N0 = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), I0 = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), D0 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), F0 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), j0 = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), B0 = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), q0 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), H0 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Y0 = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), U0 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), K0 = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), W0 = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function G0(e, t) {
  St(t, !0);
  const a = location.pathname === "/tune", r = new wh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ j(() => r.current ? Rp : Zg);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ $(Tt([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), x = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), T = /* @__PURE__ */ $(!1), A = /* @__PURE__ */ $(!1), L = /* @__PURE__ */ $(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), C = /* @__PURE__ */ $(null), U = /* @__PURE__ */ $(null), q = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(0);
  function R() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let F = /* @__PURE__ */ $(null), z = /* @__PURE__ */ $(Tt(R())), G = /* @__PURE__ */ $("newest");
  const B = /* @__PURE__ */ j(() => n(G) === "newest" || n(G) === "oldest");
  let de = /* @__PURE__ */ $(Tt(
    Kh()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ j(() => n(F)?.mix?.sorts.includes(n(G)) ? n(F).mix.groups : null);
  let te = /* @__PURE__ */ $(Tt(
    Sf()
    // "above" their days, "beside" them, or "off"
  )), Q = /* @__PURE__ */ $(Tt(Bm())), ke = /* @__PURE__ */ $(Tt(
    Sg()
    // how large the photographs are drawn, remembered too
  )), se = /* @__PURE__ */ $(null), fe = /* @__PURE__ */ $(null), re = /* @__PURE__ */ $(null), oe = /* @__PURE__ */ $(null), Me = /* @__PURE__ */ $(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Oe = /* @__PURE__ */ j(() => n(re) ? n(oe) : n(fe)), we = /* @__PURE__ */ j(() => n(re) ? n(Me) : n(L)), Se = /* @__PURE__ */ j(() => n(o) === "grid" && !n(re) && n(L).total === null ? n(U) : null);
  let Ne = /* @__PURE__ */ $(null), We = /* @__PURE__ */ $(!1), ve = /* @__PURE__ */ $(Tt([])), Te = /* @__PURE__ */ $(null), V = null;
  const ie = /* @__PURE__ */ j(() => ri[n(l)]), He = /* @__PURE__ */ j(() => n(ie).table !== !1), nt = /* @__PURE__ */ j(() => n(He) || n(ie).tree === !0), et = /* @__PURE__ */ j(() => n(ie).sheet !== !1 && (n(d) !== null || !n(nt))), Ie = /* @__PURE__ */ j(() => ({
    sort: n(G),
    ...n(le) && { mix: Yh(Hh(n(de), n(le))) },
    ...Object.fromEntries(Object.entries(n(z)).filter(([, P]) => P.length > 0))
  })), at = /* @__PURE__ */ j(() => ({ ...n(Ie), ...Hi(n(Q)) })), ot = /* @__PURE__ */ j(() => n(z).kind?.length ? { kind: n(z).kind } : {}), ct = /* @__PURE__ */ j(() => ({ sort: "oldest", day: n(re)?.day, ...n(ot) })), it = /* @__PURE__ */ j(() => ({ ...n(ct), ...Hi(n(Q)) })), yt = /* @__PURE__ */ j(() => n(Q).on ? "deck" : "plain"), Ce = /* @__PURE__ */ j(() => n(ve).map((P) => P.key)), $e = /* @__PURE__ */ j(() => z1(n(ve))), je = /* @__PURE__ */ j(() => du(n(Q)));
  Pt(() => {
    n(je), an(() => {
      w(ve, [], !0), n(
        q
        // it would bring back stacks that are gone
      )?.undo && w(q, null);
    });
  }), Pt(() => {
    n(at), an(() => {
      w(Te, null);
    });
  });
  const tt = (P) => n(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, Xe = /* @__PURE__ */ j(() => tt(n(Ie))), Ze = /* @__PURE__ */ j(() => tt(n(at))), mt = /* @__PURE__ */ j(() => n(ie).rule === !1 || n(h).size === 0 ? [] : n(c).filter((P) => n(h).has(P.key)).map((P) => n(ie).toRule(P, n(i))).filter((P) => P && Zc(n(p)?.rules ?? [], P) !== "exclude")), Ct = /* @__PURE__ */ j(() => (n(p)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), It = pf();
  function W(P, ue = null) {
    const { text: Le, again: ft, soon: Et } = Cp(P, kn);
    if (kn && ue && ft && n(o) === "grid" && !n(re) && n(L).total === null) {
      const Wt = String(P).includes("/api/") ? "Your photos did not load" : Le;
      w(
        U,
        {
          text: Wt,
          soon: Et,
          retries: new Set(n(U)?.retries).add(ue)
        },
        !0
      );
      return;
    }
    const Vt = new Set(n(C)?.retries);
    ue && ft && Vt.add(ue), w(C, { text: Le, retries: Vt }, !0);
  }
  function ne() {
    const { retries: P } = n(C);
    w(C, null);
    for (const ue of P) ue();
  }
  function Ae() {
    for (const P of n(U).retries) P();
  }
  Pt(() => {
    if (!n(Se)?.soon) return;
    const P = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(P);
  });
  async function Ee(P, ue = null) {
    try {
      return n(C)?.retries.size || w(C, null), await P();
    } catch (Le) {
      return W(Le, ue), null;
    }
  }
  function rt(P, { undo: ue = null } = {}) {
    w(q, { text: P, undo: ue }, !0);
  }
  const lt = () => n(Oe)?.refresh();
  async function Qe(P) {
    const ue = await P;
    return n(C)?.retries.has(lt) && w(C, null), ue;
  }
  function H({ error: P, ...ue }) {
    return P && W(P, lt), ue;
  }
  const me = Dc(
    () => {
      w(S, !0), Ee(async () => {
        const P = n(d), ue = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Le, value: ft } = await It(() => jt.counts(P, ue));
        Le || (w(p, ft, !0), w(x, P, !0));
      }).finally(() => {
        w(S, !1);
      });
    },
    220
  );
  async function Re() {
    w(_, "loading");
    const P = await Ee(() => jt.files());
    w(_, P, !0), w(k, !1), w(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ae(P = !1) {
    if (n(o) !== "triage" || !n(He)) {
      w(c, [], !0);
      return;
    }
    w(A, !0);
    const ue = n(ie).name === "source_folder" && n(i) ? { root: n(i) } : {};
    P && (ue.live = "1");
    const Le = await Ee(() => jt.screen(n(ie).name, ue));
    w(c, Le?.rows ?? [], !0), w(A, !1);
  }
  let _e = !1;
  Pt(() => {
    n(l), n(o), an(() => {
      w(u, null), w(d, null), w(i, null), Be(), n(o) === "triage" && (ae(), me.now(), _e || (_e = !0, Re()));
    });
  }), Pt(() => {
    n(i), an(() => {
      n(o) === "triage" && (Be(), ae());
    });
  });
  async function pe() {
    await Ee(
      async () => {
        w(F, await jt.facets(), !0);
      },
      pe
    );
  }
  mn(pe), Pt(() => {
    if (!n(F)) return;
    const P = n(F).stacking?.levels ?? [];
    an(() => {
      const ue = qm(n(Q), P);
      ue !== n(Q) && w(Q, qi(ue), !0);
    });
  });
  function K(P, ue) {
    w(z, { ...n(z), [P]: ue }, !0);
  }
  function he(P) {
    if (n(ie).sheet !== !1) {
      if (n(ie).drill && !n(i)) {
        w(u, P.key, !0), w(
          d,
          {
            ...n(ie).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(i, P.key, !0), me();
        return;
      }
      w(u, P.key, !0), w(
        d,
        {
          ...n(ie).toRule(P, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), me();
    }
  }
  function Ge(P, ue, Le) {
    const ft = new Set(n(h)), Et = !ft.has(P.key), Vt = Le && n(v) !== null ? n(c).findIndex((wt) => wt.key === n(v)) : -1, [Wt, Ft] = Vt < 0 ? [ue, ue] : Vt < ue ? [Vt, ue] : [ue, Vt];
    for (let wt = Wt; wt <= Ft; wt++)
      Et ? ft.add(n(c)[wt].key) : ft.delete(n(c)[wt].key);
    w(h, ft, !0), w(v, P.key, !0);
  }
  function Be() {
    w(h, /* @__PURE__ */ new Set(), !0), w(v, null);
  }
  function Je(P) {
    w(d, P, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), me();
  }
  function De(P = !1) {
    w(d, null), w(u, null), P && w(i, null), me.now();
  }
  async function ze() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), vc(D), await ae(), me.now();
  }
  async function qe() {
    if (!n(d)) return;
    w(T, !0);
    const P = n(d).at === "end" ? void 0 : 0, ue = await Ee(() => jt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(ie).id} ${n(ie).title}`
      },
      P
    ));
    w(T, !1), ue && (w(d, null), w(u, null), await ze());
  }
  async function Ye() {
    const P = n(mt);
    if (!P.length) {
      Be();
      return;
    }
    w(T, !0);
    for (const ue of P)
      if (!await Ee(() => jt.addRule({
        column: ue.column,
        op: ue.op,
        value: ue.value,
        decision: "exclude",
        note: `screen ${n(ie).id} ${n(ie).title}`
      }))) break;
    w(T, !1), Be(), w(d, null), w(u, null), await ze();
  }
  async function ut(P) {
    if (!P || Rl(n(Ct), P)) return;
    w(T, !0);
    const ue = await Ee(() => jt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${n(ie).id} ${n(ie).title}`
    }));
    w(T, !1), ue && await ze();
  }
  const gt = (P) => ut(Vc(P.p ?? "")), dt = (P) => ut(P.key);
  async function _t(P) {
    w(T, !0), await Ee(() => jt.deleteRule(P.id)), w(T, !1), await ze();
  }
  async function Bt(P, ue) {
    w(T, !0), await Ee(() => jt.moveRule(P.id, ue)), w(T, !1), await ze();
  }
  async function Zt() {
    await Ee(async () => {
      w(F, await jt.facets(), !0);
    });
  }
  async function qt(P, ue) {
    const Le = await Ee(() => jt.override(P.s, ue));
    return Le ? (w(k, !0), me(), Le.decision) : P.o ?? null;
  }
  async function Gt(P) {
    if (n(o) !== "grid") return jt.page(n(d), P);
    const ue = n(Ze), Le = P ? 1e3 : 200, ft = await Qe(jt.photos({ limit: Le, ...n(at), ...P || {} }));
    return n(ve).length && ue === n(Ze) && w(ve, R1(n(ve), ft.photos.map(kr)), !0), ft;
  }
  const be = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function Pe(P, ue, Le, ft = !1) {
    if (n(o) === "grid") {
      if (n(We) && !n(re)) {
        if (ft && n(Te) !== null) {
          const Et = n(fe)?.itemsBetween(n(Te), Le) ?? [];
          w(ve, Oo(n(ve), Et.map(kr), !bt(P)), !0);
        } else
          w(ve, _i(n(ve), kr(P)), !0);
        w(Te, Le, !0);
        return;
      }
      Ue(P, ue, Le);
      return;
    }
    Ee(() => jt.revealOrigin(P.id));
  }
  function Ue(P, ue, Le) {
    w(
      se,
      {
        name: P.k ?? null,
        frames: be(P),
        cover: P.id,
        origin: ue && Nm(ue),
        prints: ue ? Im(ue) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const bt = (P) => n(ve).some((ue) => ue.key === lo(P));
  function Kt(P, ue) {
    V = {
      from: n(ve),
      adding: P === null || !bt(P)
    }, ue !== null && w(Te, ue, !0);
  }
  function ye(P) {
    w(ve, Oo(V.from, P.map(kr), V.adding), !0);
  }
  function Yt() {
    V = null;
  }
  function Jt() {
    w(ve, [], !0), w(Te, null);
  }
  function yn() {
    const P = n(ve);
    Jt(), !(P.length < 2) && rt("Selection cleared", {
      undo: () => {
        w(We, !0), w(ve, P, !0);
      }
    });
  }
  function na(P, ue) {
    w(We, !0), w(ve, _i(n(ve), kr(P)), !0), w(Te, ue, !0);
  }
  async function Yn(P, ue = !1) {
    const Le = n(Ze), { from: ft, items: Et } = await n(fe)?.dayAround(P) ?? { from: P, items: [] };
    !Et.length || Le !== n(Ze) || (w(We, !0), w(ve, Oo(n(ve), Et.map(kr), ue || !Et.every(bt)), !0), w(Te, ft, !0));
  }
  function _n(P, ue) {
    n(We) ? Yn(ue) : P && Ha({ day: P }, ue);
  }
  const bn = /* @__PURE__ */ j(() => n(se) !== null && jo(n(se).at, -1, n(we).count, n(we).exhausted) !== null), In = /* @__PURE__ */ j(() => n(se) !== null && jo(n(se).at, 1, n(we).count, n(we).exhausted) !== null), Ba = 120;
  let qa = !1, $a = 0;
  async function Hr(P, ue = !1) {
    const Le = performance.now();
    if (!n(se) || qa || ue && Le - $a < Ba) return;
    const ft = jo(n(se).at, P, n(we).count, n(we).exhausted);
    if (ft !== null) {
      $a = Le, qa = !0;
      try {
        const Et = await n(Oe)?.walkTo(ft);
        if (!Et || !n(se)) return;
        Ue(Et.item, Et.tile, ft), n(se).still = !0;
      } finally {
        qa = !1;
      }
    }
  }
  Pt(() => {
    const P = n(se)?.at;
    if (P === void 0 || kn && !n(se).still) return;
    const ue = setTimeout(
      () => {
        for (const Le of [P + 1, P - 1]) {
          const ft = Le >= 0 && Le < n(we).count ? n(Oe)?.tileAt(Le)?.item : null;
          ft && !(kn && ft.m) && (new Image().src = ro(ft.s));
        }
      },
      200
    );
    return () => clearTimeout(ue);
  });
  async function fa() {
    const P = n(se)?.at ?? null;
    w(se, null), await Ja(), P !== null && n(Oe)?.focusTile(P);
  }
  function aa(P) {
    Ee(() => jt.revealPhoto(P.id));
  }
  let Un = /* @__PURE__ */ $(!1);
  async function ks(P) {
    if (n(Un)) return !1;
    w(Un, !0);
    try {
      return await Ee(async () => (await jt.fixStack(P), !0)) ? (n(
        re
        // hidden, so it waits until it is shown
      ) && n(fe)?.refresh(), await n(Oe)?.refresh(), !0) : !1;
    } finally {
      w(Un, !1);
    }
  }
  async function er(P, ue) {
    const { frames: Le, cover: ft, taken: Et } = n(se), Vt = P === "cover" ? Dp(Le, ue) : P === "remove" ? Fp(ue) : jp(Le, Et);
    if (!await ks(Vt) || (rt(P === "reset" && Le.length === 1 ? "Put back in its stack" : Ss[P]), !n(se))) return;
    const Wt = P === "remove" ? Le.filter((zn) => zn.id !== ue.id) : Le, Ft = P === "cover" ? ue : Wt.find((zn) => zn.id === ft) ?? Wt[0], wt = await n(Oe)?.indexOf(Ft.id) ?? -1;
    if (!n(se)) return;
    if (wt < 0) {
      w(se, null);
      return;
    }
    const { item: xn, tile: Kn } = n(Oe).tileAt(wt);
    Ue(xn, Kn, wt), n(se).still = !0, n(se).taken = P === "remove" ? [...Et, ue.s] : P === "reset" ? [] : Et;
  }
  const Ss = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function tr() {
    const [P] = n(ve)[0].ids, { photos: ue } = n($e);
    if (!await ks(Ip(n(ve)))) return;
    Jt(), rt(`Stacked ${vt(ue)} photos`);
    const Le = await n(fe)?.indexOf(P) ?? -1;
    Le >= 0 && n(fe).flash(Le);
  }
  function Ms(P, ue, Le, ft, Et) {
    w(Ne, { item: P, tile: ue, at: Le, x: ft, y: Et }, !0);
  }
  function Es() {
    const P = n(Ne)?.at ?? null;
    w(Ne, null), P !== null && n(Oe)?.focusTile(P);
  }
  function Ts({ item: P, tile: ue, at: Le }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ue(P, ue, Le)
      },
      ...n(re) ? [] : [
        {
          label: "Same day",
          run: () => Ha({ photo: P.id }, Le)
        }
      ],
      ...kn ? [] : [{ label: "Show in folder", run: () => aa(P) }],
      ...n(re) ? [] : [
        {
          label: bt(P) ? "Deselect" : "Select",
          run: () => na(P, Le)
        }
      ],
      ...n(We) && !n(re) && n(B) && n(te) !== "off" ? [{ label: "Select whole day", run: () => Yn(Le, !0) }] : []
    ];
  }
  const Ut = (P) => jt.day({ photo: P, ...n(ot) }).catch(() => null), va = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function En(P, ue) {
    const Le = await Ee(() => jt.day({ ...P, ...n(ot) }), ue);
    return Le && !Le.day && rt("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let ka = null;
  async function Ha(P, ue) {
    const Le = await En(P, () => Ha(P, ue));
    if (!Le || n(re)) return;
    const ft = P.photo ?? null;
    w(se, null), ka = ue, n(
      fe
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ft, entered: !0 }, "", va(Le.day)), w(re, { ...Le, photo: ft }, !0);
  }
  async function As(P) {
    const ue = await En({ day: P }, () => As(P));
    !ue || !n(re) || (history.replaceState({ ...history.state, photo: null }, "", va(ue.day)), w(re, { ...ue, photo: null }, !0));
  }
  function nr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", va(null)), Yr();
  }
  async function Yr() {
    w(se, null), w(Ne, null), n(re) && (w(re, null), await Ja(), ka !== null && n(fe)?.flash(ka), ka = null);
  }
  async function ar() {
    const P = new URLSearchParams(location.search).get("day"), ue = P ? await En({ day: P }, ar) : null;
    if (!ue) {
      Yr();
      return;
    }
    w(se, null), w(Ne, null), w(re, { ...ue, photo: history.state?.photo ?? null }, !0);
  }
  mn(ar), Pt(() => {
    const P = n(re)?.photo, ue = n(oe);
    !P || !ue || an(async () => {
      const Le = await ue.indexOf(P);
      Le < 0 || n(re)?.photo !== P || (await ue.walkTo(Le), ue.flash(Le));
    });
  });
  const Ya = (P) => Qe(jt.photos({ limit: 500, ...n(it), ...P || {} }));
  async function Rs() {
    const { photos: P } = n($e);
    try {
      await navigator.clipboard.writeText(L1(
        {
          stacking: n(Q),
          sort: n(G),
          filters: n(z)
        },
        n(ve)
      )), rt(`Copied the ${P === 1 ? "id" : "ids"} of ${vt(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        C,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ps(P) {
    P.key !== "Escape" || n(o) !== "grid" || n(se) || n(Ne) || document.querySelector(".popover") || (n(re) ? nr() : n(ve).length ? yn() : w(We, !1));
  }
  Pt(() => {
    document.title = n(re) ? `${Oa(n(re).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ur = W0();
  At("popstate", nn, ar), At("keydown", nn, Ps, !0);
  var Kr = Ke(Ur);
  {
    var Wr = (P) => {
      var ue = M0(), Le = f(ue);
      {
        var ft = (Wt) => {
          var Ft = k0();
          y(Wt, Ft);
        }, Et = (Wt) => {
          var Ft = S0(), wt = Ke(Ft), xn = f(wt), Kn = g(wt, 2);
          I(() => N(xn, n(Se).text)), X("click", Kn, Ae), y(Wt, Ft);
        };
        J(Le, (Wt) => {
          n(Se).soon ? Wt(ft) : Wt(Et, -1);
        });
      }
      var Vt = g(Le, 2);
      X("click", Vt, () => Ee(jt.signOut)), y(P, ue);
    }, zs = (P) => {
      var ue = Bn(), Le = Ke(ue);
      {
        let ft = /* @__PURE__ */ j(() => n(B) ? n(te) : null), Et = /* @__PURE__ */ j(() => !kn && n(Q).on && n(ve).length > 1 ? tr : null), Vt = /* @__PURE__ */ j(() => kn ? () => Ee(jt.signOut) : null);
        Zd(Le, () => n(s), (Wt, Ft) => {
          Ft(Wt, {
            get facets() {
              return n(F);
            },
            get filters() {
              return n(z);
            },
            get sort() {
              return n(G);
            },
            get dates() {
              return n(ft);
            },
            get stacking() {
              return n(Q);
            },
            get total() {
              return n(we).total;
            },
            get tiles() {
              return n(we).tiles;
            },
            get stacked() {
              return n(we).stacked;
            },
            get loading() {
              return n(we).loading;
            },
            get day() {
              return n(re);
            },
            onday: As,
            onleaveday: nr,
            get selecting() {
              return n(We);
            },
            get selectedTally() {
              return n($e);
            },
            onfilter: K,
            onsort: (wt) => w(G, wt, !0),
            get mixes() {
              return n(le);
            },
            get mix() {
              return n(de);
            },
            onmix: (wt) => w(de, Wh(wt), !0),
            ondates: (wt) => w(te, Mf(wt), !0),
            onstack: (wt) => w(Q, qi(wt), !0),
            get size() {
              return n(ke);
            },
            onzoom: (wt) => w(ke, Mg(wt), !0),
            onclear: () => w(z, {}, !0),
            onselecting: (wt) => {
              w(We, wt, !0), wt || yn();
            },
            oncopy: Rs,
            get onstackthese() {
              return n(Et);
            },
            get fixing() {
              return n(Un);
            },
            ondeselect: yn,
            ontriage: () => w(o, "triage"),
            get onsignout() {
              return n(Vt);
            }
          });
        });
      }
      y(P, ue);
    };
    J(Kr, (P) => {
      n(Se) ? P(Wr) : n(o) === "grid" && P(zs, 1);
    });
  }
  var Gr = g(Kr, 2);
  {
    var bo = (P) => {
      x0(P, {});
    };
    J(Gr, (P) => {
      a && P(bo);
    });
  }
  var br = g(Gr, 2);
  let Xr;
  var b = f(br);
  {
    var E = (P) => {
      var ue = O0(), Le = f(ue), ft = g(Le, 4);
      ht(ft, 21, () => ri, oa, (Qt, vn, ha) => {
        var Xt = E0();
        let Cn;
        var ra = f(Xt), Sa = f(ra), hn = g(ra, 1, !0);
        I(() => {
          Cn = Fe(Xt, 1, "nav svelte-1n46o8q", null, Cn, { on: ha === n(l) }), ce(Xt, "aria-current", ha === n(l) ? "page" : void 0), N(Sa, n(vn).id), N(hn, n(vn).title);
        }), X("click", Xt, () => w(l, ha, !0)), y(Qt, Xt);
      });
      var Et = g(ft, 2);
      {
        var Vt = (Qt) => {
          var vn = T0(), ha = f(vn);
          I(() => N(ha, n(ie).picker)), y(Qt, vn);
        };
        J(Et, (Qt) => {
          n(ie).picker && Qt(Vt);
        });
      }
      var Wt = g(Et, 2);
      {
        var Ft = (Qt) => {
          var vn = L0(), ha = Ke(vn);
          {
            var Xt = (hn) => {
              var Tn = z0(), An = f(Tn);
              {
                var sa = (pa) => {
                  var ma = A0(), Rn = Ke(ma), _a = /* @__PURE__ */ j(() => De.bind(null, !0)), Jr = g(Rn, 2), Qr = f(Jr);
                  I(() => N(Qr, `in ${n(i) ?? ""}`)), X("click", Rn, function(...$r) {
                    n(_a)?.apply(this, $r);
                  }), y(pa, ma);
                }, ga = (pa) => {
                  var ma = P0(), Rn = Ke(ma), _a = f(Rn), Jr = g(Rn, 2);
                  {
                    var Qr = ($r) => {
                      var bu = R0();
                      y($r, bu);
                    };
                    J(Jr, ($r) => {
                      n(c)[0]?.scope === "whole inventory" && $r(Qr);
                    });
                  }
                  I(() => N(_a, n(ie).relive)), X("click", Rn, () => ae(!0)), y(pa, ma);
                };
                J(An, (pa) => {
                  n(ie).drill && n(i) ? pa(sa) : pa(ga, -1);
                });
              }
              y(hn, Tn);
            };
            J(ha, (hn) => {
              (n(ie).drill && n(i) || n(ie).relive) && hn(Xt);
            });
          }
          var Cn = g(ha, 2);
          {
            var ra = (hn) => {
              var Tn = C0();
              y(hn, Tn);
            };
            J(Cn, (hn) => {
              n(A) && hn(ra);
            });
          }
          var Sa = g(Cn, 2);
          {
            let hn = /* @__PURE__ */ j(() => n(p)?.rules ?? []);
            Jm(Sa, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(ie);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(h);
              },
              get rules() {
                return n(hn);
              },
              get picked() {
                return n(u);
              },
              onpick: he,
              oncheck: Ge
            });
          }
          y(Qt, vn);
        };
        J(Wt, (Qt) => {
          n(He) && Qt(Ft);
        });
      }
      var wt = g(Wt, 2);
      {
        var xn = (Qt) => {
          v0(Qt, {
            get root() {
              return Ir;
            },
            get version() {
              return n(D);
            },
            get excludedDirs() {
              return n(Ct);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(T);
            },
            onload: (vn) => Ee(() => jt.tree(vn)),
            onpick: he,
            onexclude: dt
          });
        };
        J(wt, (Qt) => {
          n(ie).tree && Qt(xn);
        });
      }
      var Kn = g(wt, 2);
      {
        let Qt = /* @__PURE__ */ j(() => n(p)?.rules ?? []), vn = /* @__PURE__ */ j(() => n(p)?.unmatched ?? null);
        A1(Kn, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(vn);
          },
          get busy() {
            return n(T);
          },
          ondelete: _t,
          onmove: Bt
        });
      }
      var zn = g(Kn, 2);
      b1(zn, { oncomplete: Zt }), X("click", Le, () => w(o, "grid")), y(P, ue);
    };
    J(b, (P) => {
      n(o) === "triage" && P(E);
    });
  }
  var O = g(b, 2), Y = f(O);
  {
    var Z = (P) => {
      var ue = B0(), Le = Ke(ue), ft = f(Le), Et = g(Le, 2), Vt = f(Et), Wt = g(Et, 2);
      Mh(Wt, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(_);
        },
        get filesAt() {
          return n(m);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: Re
      });
      var Ft = g(Wt, 2);
      {
        var wt = (Xt) => {
          i1(Xt, {});
        };
        J(Ft, (Xt) => {
          n(ie).name === "dimensions" && Xt(wt);
        });
      }
      var xn = g(Ft, 2);
      {
        var Kn = (Xt) => {
          var Cn = N0(), ra = f(Cn), Sa = f(ra), hn = g(ra, 2), Tn = f(hn);
          {
            var An = (Rn) => {
              var _a = tn("Already excluded.");
              y(Rn, _a);
            }, sa = (Rn) => {
              var _a = tn();
              I(
                (Jr, Qr) => N(_a, `Saves ${Jr ?? ""} exclude ${n(mt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Qr ?? ""}`),
                [
                  () => vt(n(mt).length),
                  () => n(mt).length < n(h).size ? ` ${vt(n(h).size - n(mt).length)} already excluded.` : ""
                ]
              ), y(Rn, _a);
            };
            J(Tn, (Rn) => {
              n(mt).length ? Rn(sa, -1) : Rn(An);
            });
          }
          var ga = g(hn, 2), pa = f(ga), ma = g(ga, 2);
          I(
            (Rn, _a) => {
              N(Sa, `${Rn ?? ""} ticked`), ga.disabled = n(T) || !n(mt).length, N(pa, _a), ma.disabled = n(T);
            },
            [
              () => vt(n(h).size),
              () => n(T) ? "Saving…" : `Exclude ${vt(n(mt).length)}`
            ]
          ), X("click", ga, Ye), X("click", ma, Be), y(Xt, Cn);
        };
        J(xn, (Xt) => {
          n(h).size && Xt(Kn);
        });
      }
      var zn = g(xn, 2);
      {
        let Xt = /* @__PURE__ */ j(() => n(x) === n(d) ? n(p) : null);
        k1(zn, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(ie);
          },
          get saving() {
            return n(T);
          },
          get counts() {
            return n(Xt);
          },
          get busy() {
            return n(S);
          },
          onedit: Je,
          onconfirm: qe,
          onclear: De
        });
      }
      var Qt = g(zn, 2);
      {
        var vn = (Xt) => {
          var Cn = I0(), ra = f(Cn), Sa = f(ra);
          {
            var hn = (An) => {
              var sa = tn("No kept files match.");
              y(An, sa);
            }, Tn = (An) => {
              var sa = tn();
              I((ga) => N(sa, `${ga ?? ""} files${n(L).loading ? " · loading…" : ""}`), [() => vt(n(L).total ?? n(L).count)]), y(An, sa);
            };
            J(Sa, (An) => {
              n(L).exhausted && !n(L).count ? An(hn) : An(Tn, -1);
            });
          }
          y(Xt, Cn);
        }, ha = (Xt) => {
          var Cn = j0(), ra = f(Cn);
          {
            var Sa = (Tn) => {
              var An = D0();
              y(Tn, An);
            }, hn = (Tn) => {
              var An = F0(), sa = Ke(An), ga = f(sa), pa = g(sa, 2), ma = f(pa);
              I(() => {
                N(ga, `${n(ie).prompt ?? ""} on the left`), N(ma, `Its files appear here${n(ie).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Tn, An);
            };
            J(ra, (Tn) => {
              n(ie).sheet === !1 ? Tn(Sa) : Tn(hn, -1);
            });
          }
          y(Xt, Cn);
        };
        J(Qt, (Xt) => {
          n(et) ? Xt(vn) : Xt(ha, -1);
        });
      }
      I(() => {
        N(ft, n(ie).title), N(Vt, n(ie).blurb);
      }), y(P, ue);
    };
    J(Y, (P) => {
      n(o) === "triage" && P(Z);
    });
  }
  var ge = g(Y, 2);
  {
    var xe = (P) => {
      var ue = Bn(), Le = Ke(ue);
      Js(Le, () => n(o), (ft) => {
        {
          let Et = /* @__PURE__ */ j(() => n(o) === "grid" ? n(je) : ""), Vt = /* @__PURE__ */ j(() => n(o) === "grid" ? null : n(p)?.page_paths ?? null), Wt = /* @__PURE__ */ j(() => n(o) === "triage"), Ft = /* @__PURE__ */ j(() => n(o) === "grid" && n(We)), wt = /* @__PURE__ */ j(() => n(o) === "grid" ? n(yt) : "plain"), xn = /* @__PURE__ */ j(() => n(o) === "grid" ? n(ke) : void 0), Kn = /* @__PURE__ */ j(() => !n(re)), zn = /* @__PURE__ */ j(() => n(o) === "grid" && n(B) ? n(G) : null), Qt = /* @__PURE__ */ j(() => n(o) === "grid" ? Ms : null);
          Mn(
            ji(ft, {
              get key() {
                return n(Xe);
              },
              get grouped() {
                return n(Et);
              },
              fetchPage: Gt,
              get total() {
                return n(Vt);
              },
              get triage() {
                return n(Wt);
              },
              get excludedDirs() {
                return n(Ct);
              },
              get selecting() {
                return n(Ft);
              },
              get selectedKeys() {
                return n(Ce);
              },
              get look() {
                return n(wt);
              },
              get tall() {
                return n(xn);
              },
              get active() {
                return n(Kn);
              },
              get dated() {
                return n(zn);
              },
              get dates() {
                return n(te);
              },
              onDay: _n,
              get onMenu() {
                return n(Qt);
              },
              onActivate: Pe,
              onOverride: qt,
              onExcludeFolder: gt,
              onSweepStart: Kt,
              onSweepMove: ye,
              onSweepEnd: Yt,
              onState: (vn) => w(L, { ...n(L), ...H(vn) }, !0)
            }),
            (vn) => w(fe, vn, !0),
            () => n(fe)
          );
        }
      }), y(P, ue);
    };
    J(ge, (P) => {
      (n(et) || n(o) === "grid") && P(xe);
    });
  }
  var Ve = g(ge, 2);
  {
    var st = (P) => {
      var ue = K0(), Le = f(ue);
      {
        var ft = (Ft) => {
          var wt = q0(), xn = g(Ke(wt), 2);
          X("click", xn, nr), y(Ft, wt);
        }, Et = (Ft) => {
          var wt = H0(), xn = g(Ke(wt), 2);
          X("click", xn, () => w(z, {}, !0)), y(Ft, wt);
        }, Vt = /* @__PURE__ */ j(() => Object.values(n(z)).some((Ft) => Ft.length)), Wt = (Ft) => {
          var wt = U0(), xn = g(Ke(wt), 2);
          {
            var Kn = (zn) => {
              var Qt = Y0();
              X("click", Qt, () => location.assign("/add")), y(zn, Qt);
            };
            J(xn, (zn) => {
              kn || zn(Kn);
            });
          }
          y(Ft, wt);
        };
        J(Le, (Ft) => {
          n(re) ? Ft(ft) : n(Vt) ? Ft(Et, 1) : Ft(Wt, -1);
        });
      }
      y(P, ue);
    };
    J(Ve, (P) => {
      n(o) === "grid" && n(we).total === 0 && !n(we).loading && P(st);
    });
  }
  var pt = g(Ve, 2);
  {
    var Ot = (P) => {
      {
        let ue = /* @__PURE__ */ j(() => JSON.stringify(n(ct)));
        Mn(
          ji(P, {
            get key() {
              return n(ue);
            },
            get grouped() {
              return n(je);
            },
            fetchPage: Ya,
            get look() {
              return n(yt);
            },
            get tall() {
              return n(ke);
            },
            onMenu: Ms,
            onActivate: Pe,
            onState: (Le) => w(Me, { ...n(Me), ...H(Le) }, !0)
          }),
          (Le) => w(oe, Le, !0),
          () => n(oe)
        );
      }
    };
    J(pt, (P) => {
      n(re) && P(Ot);
    });
  }
  var Ht = g(br, 2);
  {
    var Dn = (P) => {
      {
        let ue = /* @__PURE__ */ j(() => kn ? null : n(se).name), Le = /* @__PURE__ */ j(() => n(re) ? null : (Et) => Ha({ photo: Et }, n(se).at)), ft = /* @__PURE__ */ j(() => kn ? null : aa);
        a1(P, {
          get frames() {
            return n(se).frames;
          },
          get cover() {
            return n(se).cover;
          },
          get origin() {
            return n(se).origin;
          },
          get prints() {
            return n(se).prints;
          },
          get name() {
            return n(ue);
          },
          get still() {
            return n(se).still;
          },
          get fixing() {
            return n(Un);
          },
          onfix: er,
          caption: Ut,
          get onsameday() {
            return n(Le);
          },
          get back() {
            return n(bn);
          },
          get forward() {
            return n(In);
          },
          onstep: Hr,
          get onreveal() {
            return n(ft);
          },
          onclose: fa
        });
      }
    };
    J(Ht, (P) => {
      n(se) && P(Dn);
    });
  }
  var Fn = g(Ht, 2);
  {
    var Nt = (P) => {
      {
        let ue = /* @__PURE__ */ j(() => Ts(n(Ne)));
        qc(P, {
          get x() {
            return n(Ne).x;
          },
          get y() {
            return n(Ne).y;
          },
          get items() {
            return n(ue);
          },
          onclose: Es
        });
      }
    };
    J(Fn, (P) => {
      n(Ne) && P(Nt);
    });
  }
  var fn = g(Fn, 2);
  let Vr;
  var Zr = f(fn);
  {
    var pu = (P) => {
      {
        let ue = /* @__PURE__ */ j(() => n(C)?.text), Le = /* @__PURE__ */ j(() => n(C)?.retries.size ? { label: "Try again", run: ne } : null);
        Yi(P, {
          error: !0,
          get text() {
            return n(ue);
          },
          get action() {
            return n(Le);
          },
          onclose: () => w(C, null)
        });
      }
    };
    J(Zr, (P) => {
      n(C) && P(pu);
    });
  }
  var mu = g(Zr, 2);
  {
    var _u = (P) => {
      var ue = Bn(), Le = Ke(ue);
      Js(Le, () => n(q), (ft) => {
        {
          let Et = /* @__PURE__ */ j(() => n(q)?.text), Vt = /* @__PURE__ */ j(() => n(q)?.undo ? { label: "Undo", run: n(q).undo } : null);
          Yi(ft, {
            get text() {
              return n(Et);
            },
            get action() {
              return n(Vt);
            },
            onclose: () => w(q, null)
          });
        }
      }), y(P, ue);
    };
    J(mu, (P) => {
      n(q) && P(_u);
    });
  }
  I(() => {
    Xr = Fe(br, 1, "shell", null, Xr, { bare: n(o) === "grid" }), Vr = Fe(fn, 1, "status", null, Vr, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(se) || n(We) && !n(re))
    });
  }), y(e, Ur), Mt();
}
zt(["click"]);
var X0 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), V0 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), Z0 = /* @__PURE__ */ M('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function hu(e, t) {
  St(t, !0);
  let a = ee(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ee(t, "onpress", 3, () => {
  }), s = ee(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ $(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, _) {
    if (x.pointerType !== "mouse") return;
    const m = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = m.right + 340 < document.documentElement.clientWidth;
        w(
          l,
          {
            s: _.s,
            x: k ? m.right + 10 : m.left - 330,
            y: Math.max(10, Math.min(m.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), w(l, null);
  }
  Pt(() => () => clearTimeout(i));
  var d = Z0();
  At("scroll", nn, u);
  var h = Ke(d);
  ht(h, 23, () => t.faces, (x) => x.id, (x, _, m) => {
    var k = X0();
    let S;
    var T = f(k);
    I(
      (A, L, C) => {
        ce(k, "aria-pressed", A), ce(k, "aria-label", `Face ${n(m) + 1}${L ?? ""}`), S = Fe(k, 1, "svelte-1v0n1ex", null, S, C), ce(T, "src", `/f/${n(_).id ?? ""}`);
      },
      [
        () => a().has(n(_).id),
        () => a().has(n(_).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(n(_).id) })
      ]
    ), X("click", k, () => r()(n(_))), At("pointerenter", k, (A) => c(A, n(_))), At("pointerleave", k, u), y(x, k);
  });
  var v = g(h, 2);
  {
    var p = (x) => {
      var _ = V0();
      let m;
      I(
        (k) => {
          ce(_, "src", k), m = Dt(_, "", m, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => ao(n(l).s)]
      ), y(x, _);
    };
    J(v, (x) => {
      n(l) && x(p);
    });
  }
  y(e, d), Mt();
}
zt(["click"]);
const Ui = 40;
function J0(e) {
  return {
    likely: e.filter((t) => t.friend),
    others: e.filter((t) => !t.friend)
  };
}
const Xa = (e) => e.trim().split(/\s+/).join(" ");
function Q0(e, t, a, r) {
  return r.size ? { action: "name", name: Xa(e), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Xa(e), grp: t.grp };
}
const $0 = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function e_(e) {
  return $0.map((t) => ({ ...t, faces: e.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function gu(e, t) {
  const a = new Set(e);
  return a.delete(t) || a.add(t), a;
}
var t_ = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), n_ = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), a_ = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function r_(e, t) {
  St(t, !0);
  let a = ee(t, "busy", 3, !1), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ $(Tt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (n(s)) {
      w(s, null), w(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      w(s, (await jt.faces({ grp: t.group.grp })).faces, !0);
    } catch (L) {
      t.onfail(L);
    }
  }
  function i(L) {
    L.preventDefault(), Xa(n(r)) && n(o).size < (n(s)?.length ?? 1 / 0) && t.onanswer(Q0(n(r), t.group, n(s) ?? [], n(o)));
  }
  var c = a_(), u = f(c);
  ht(u, 20, () => t.group.faces.slice(0, 8), (L) => L, (L, C) => {
    var U = t_();
    I(() => ce(U, "src", `/f/${C ?? ""}`)), y(L, U);
  });
  var d = g(u, 2), h = f(d), v = g(h, 2), p = g(d, 2), x = f(p), _ = f(x), m = g(x, 2), k = f(m), S = g(m, 2), T = g(p, 2);
  {
    var A = (L) => {
      var C = n_(), U = f(C), q = f(U), D = g(U, 2);
      hu(D, {
        get faces() {
          return n(s);
        },
        get marked() {
          return n(o);
        },
        word: "left out",
        onpress: (R) => w(o, gu(n(o), R.id), !0)
      }), I((R) => N(q, R), [
        () => n(o).size ? `${vt(n(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(L, C);
    };
    J(T, (L) => {
      n(s) && L(A);
    });
  }
  I(
    (L, C) => {
      ce(h, "aria-label", `Name of this person, in ${t.group.photos ?? ""} photos`), v.disabled = L, N(_, `${C ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ce(m, "aria-expanded", n(s) !== null), N(k, n(s) ? "Hide faces" : "See all faces"), S.disabled = a();
    },
    [
      () => a() || !Xa(n(r)),
      () => vt(t.group.photos)
    ]
  ), At("submit", d, i), hs(h, () => n(r), (L) => w(r, L)), X("click", m, l), X("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(e, c), Mt();
}
zt(["click"]);
var s_ = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), o_ = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), l_ = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), i_ = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), c_ = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), u_ = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), d_ = /* @__PURE__ */ M("<button> </button>"), f_ = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), v_ = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), h_ = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function g_(e, t) {
  St(t, !0);
  let a = ee(t, "busy", 3, !1), r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(Tt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ $(""), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(!1);
  Pt(() => {
    t.version;
    const R = t.person.id;
    let F = !0;
    return jt.faces({ person: R }).then(
      (z) => {
        if (!F) return;
        w(r, z.faces);
        const G = new Set(n(r).map((B) => B.id));
        w(s, new Set([...n(s)].filter((B) => G.has(B))), !0);
      },
      (z) => F && t.onfail(z)
    ), () => F = !1;
  });
  const c = /* @__PURE__ */ j(() => e_(n(r) ?? [])), u = (R) => w(s, gu(n(s), R.id), !0);
  async function d(R) {
    await t.onanswer(R) && (w(s, /* @__PURE__ */ new Set(), !0), w(o, ""));
  }
  async function h(R) {
    R.preventDefault();
    const F = Xa(n(l));
    if (!F || F === t.person.name) return w(i, !1);
    const z = t.people.find((G) => G.id !== t.person.id && G.name.toLowerCase() === F.toLowerCase());
    z && !confirm(`${z.name} is already here. Make ${t.person.name} and ${z.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: F }) && w(i, !1);
  }
  function v() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const p = (R) => t.onanswer({ action: "yes", person: t.person.id, faces: R });
  var x = h_(), _ = Ke(x), m = f(_);
  {
    var k = (R) => {
      var F = s_(), z = f(F);
      fl(z);
      var G = g(z, 2), B = g(G, 2);
      I(() => G.disabled = a()), At("submit", F, h), hs(z, () => n(l), (de) => w(l, de)), X("click", B, () => w(i, !1)), y(R, F);
    }, S = (R) => {
      var F = o_(), z = Ke(F), G = f(z), B = g(z, 2), de = f(B), le = g(B, 2), te = g(le, 2);
      I(
        (Q) => {
          N(G, t.person.name), N(de, `See ${Q ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), te.disabled = a();
        },
        [() => vt(t.person.photos)]
      ), X("click", B, () => location.assign(`/?person=${t.person.id}`)), X("click", le, () => (w(l, t.person.name, !0), w(i, !0))), X("click", te, v), y(R, F);
    };
    J(m, (R) => {
      n(i) ? R(k) : R(S, -1);
    });
  }
  var T = g(_, 2);
  {
    var A = (R) => {
      var F = l_();
      y(R, F);
    }, L = (R) => {
      var F = i_(), z = f(F);
      I(() => N(z, `No faces are ${t.person.name ?? ""}’s any more.`)), y(R, F);
    }, C = (R) => {
      var F = u_(), z = Ke(F);
      ht(z, 21, () => n(c), (de) => de.level, (de, le) => {
        var te = c_(), Q = f(te), ke = g(Q), se = f(ke);
        I(
          (fe) => {
            N(Q, `${n(le).title ?? ""} `), N(se, fe);
          },
          [() => vt(n(le).faces.length)]
        ), X("click", te, () => document.getElementById(n(le).level)?.scrollIntoView({ behavior: "smooth" })), y(de, te);
      });
      var G = g(z, 2), B = f(G);
      I(() => N(B, `Press the ones that are not ${t.person.name ?? ""}.`)), y(R, F);
    };
    J(T, (R) => {
      n(r) === null ? R(A) : n(c).length ? R(C, -1) : R(L, 1);
    });
  }
  var U = g(T, 2);
  ht(U, 17, () => n(c), (R) => R.level, (R, F) => {
    const z = /* @__PURE__ */ j(() => n(F).faces.filter((re) => !n(s).has(re.id)).map((re) => re.id));
    var G = f_(), B = f(G), de = f(B), le = f(de), te = g(de, 2);
    {
      var Q = (re) => {
        var oe = d_(), Me = f(oe);
        I(() => {
          oe.disabled = a() || !n(z).length, N(Me, n(z).length < n(F).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", oe, () => p(n(z))), y(re, oe);
      };
      J(te, (re) => {
        n(F).level !== "said" && re(Q);
      });
    }
    var ke = g(B, 2), se = f(ke), fe = g(ke, 2);
    hu(fe, {
      get faces() {
        return n(F).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: u
    }), I(() => {
      ce(G, "id", n(F).level), N(le, n(F).title), N(se, n(F).about);
    }), y(R, G);
  });
  var q = g(U, 2);
  {
    var D = (R) => {
      var F = v_(), z = f(F), G = f(z), B = g(z, 2), de = f(B), le = g(B, 2), te = g(le, 2), Q = g(te, 2);
      I(
        (ke, se) => {
          N(G, ke), B.disabled = a(), N(de, `Not ${t.person.name ?? ""}`), te.disabled = se;
        },
        [
          () => vt(n(s).size),
          () => a() || !Xa(n(o))
        ]
      ), At("submit", F, (ke) => {
        ke.preventDefault(), Xa(n(o)) && d({
          action: "name",
          name: Xa(n(o)),
          faces: [...n(s)]
        });
      }), X("click", B, () => d({
        action: "not",
        person: t.person.id,
        faces: [...n(s)]
      })), hs(le, () => n(o), (ke) => w(o, ke)), X("click", Q, () => w(s, /* @__PURE__ */ new Set(), !0)), y(R, F);
    };
    J(q, (R) => {
      n(s).size && R(D);
    });
  }
  y(e, x), Mt();
}
zt(["click"]);
var p_ = /* @__PURE__ */ M("<option></option>"), m_ = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), __ = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), b_ = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), w_ = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), y_ = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), x_ = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), k_ = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), S_ = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), M_ = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), E_ = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), T_ = /* @__PURE__ */ M("<button>Show more</button>"), A_ = /* @__PURE__ */ M("<button> </button>"), R_ = /* @__PURE__ */ M('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), P_ = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function z_(e, t) {
  St(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(Tt(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ $(Tt(Ui)), c = /* @__PURE__ */ $(!1);
  const u = /* @__PURE__ */ j(() => n(a)?.people.find((B) => B.id === n(l)) ?? null), d = /* @__PURE__ */ j(() => J0(n(a)?.groups ?? [])), h = /* @__PURE__ */ j(() => n(c) ? [...n(d).likely, ...n(d).others] : n(d).likely), v = (B) => w(r, B.message, !0);
  let p = 0;
  async function x() {
    clearTimeout(p);
    try {
      w(a, await jt.people()), vc(o);
    } catch (B) {
      v(B);
    }
    n(a)?.matching && (p = setTimeout(x, 1200));
  }
  async function _(B) {
    if (n(s)) return !1;
    w(s, !0), w(r, "");
    try {
      const { person: de } = await jt.name(B);
      return await x(), B.action === "rename" && m(de, !0), !0;
    } catch (de) {
      return v(de), !1;
    } finally {
      w(s, !1);
    }
  }
  function m(B, de = !1) {
    const le = B ? `/people?who=${B}` : "/people";
    de ? history.replaceState(null, "", le) : history.pushState(null, "", le), w(l, B, !0), scrollTo(0, 0);
  }
  mn(() => (x(), () => clearTimeout(p))), Pt(() => {
    document.title = n(u) ? `${n(u).name} · People` : "People";
  });
  var k = P_();
  At("popstate", nn, () => w(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var S = Ke(k);
  Al(S, { title: "People" });
  var T = g(S, 2);
  ht(T, 21, () => n(a)?.people ?? [], (B) => B.id, (B, de) => {
    var le = p_(), te = {};
    I(() => {
      te !== (te = n(de).name) && (le.value = (le.__value = n(de).name) ?? "");
    }), y(B, le);
  });
  var A = g(T, 2), L = f(A);
  {
    var C = (B) => {
      var de = m_(), le = f(de);
      I(() => N(le, `That did not work: ${n(r) ?? ""}`)), y(B, de);
    };
    J(L, (B) => {
      n(r) && B(C);
    });
  }
  var U = g(L, 2);
  {
    var q = (B) => {
      var de = __();
      y(B, de);
    };
    J(U, (B) => {
      n(a)?.failed && B(q);
    });
  }
  var D = g(U, 2);
  {
    var R = (B) => {
      var de = Bn(), le = Ke(de);
      {
        var te = (Q) => {
          var ke = b_();
          y(Q, ke);
        };
        J(le, (Q) => {
          n(r) || Q(te);
        });
      }
      y(B, de);
    }, F = (B) => {
      var de = w_();
      y(B, de);
    }, z = (B) => {
      var de = y_(), le = Ke(de), te = g(le, 2);
      Js(te, () => n(u).id, (Q) => {
        g_(Q, {
          get person() {
            return n(u);
          },
          get people() {
            return n(a).people;
          },
          get version() {
            return n(o);
          },
          get busy() {
            return n(s);
          },
          onanswer: _,
          onfail: v
        });
      }), X("click", le, () => m(null)), y(B, de);
    }, G = (B) => {
      var de = R_(), le = Ke(de);
      {
        var te = (V) => {
          var ie = E_();
          ht(ie, 21, () => n(a).people, (He) => He.id, (He, nt) => {
            var et = M_(), Ie = f(et);
            {
              var at = (tt) => {
                var Xe = x_();
                I(() => ce(Xe, "src", `/f/${n(nt).face ?? ""}`)), y(tt, Xe);
              }, ot = (tt) => {
                var Xe = k_();
                y(tt, Xe);
              };
              J(Ie, (tt) => {
                n(nt).face ? tt(at) : tt(ot, -1);
              });
            }
            var ct = g(Ie, 2), it = f(ct), yt = g(ct, 2), Ce = f(yt), $e = g(yt, 2);
            {
              var je = (tt) => {
                var Xe = S_(), Ze = f(Xe);
                I((mt) => N(Ze, `${mt ?? ""} to check`), [() => vt(n(nt).unsure)]), y(tt, Xe);
              };
              J($e, (tt) => {
                n(nt).unsure && tt(je);
              });
            }
            I(
              (tt) => {
                N(it, n(nt).name), N(Ce, `${tt ?? ""} ${n(nt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => vt(n(nt).photos)]
            ), X("click", et, () => m(n(nt).id)), y(He, et);
          }), y(V, ie);
        };
        J(le, (V) => {
          n(a).people.length && V(te);
        });
      }
      var Q = g(le, 2), ke = f(Q), se = f(ke), fe = g(ke, 2), re = f(fe);
      {
        var oe = (V) => {
          var ie = tn("Finding more photos of the people you named…");
          y(V, ie);
        }, Me = (V) => {
          var ie = tn();
          I((He) => N(ie, `${He ?? ""} ${n(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => vt(n(d).likely.length)]), y(V, ie);
        }, Oe = (V) => {
          var ie = tn("Everybody you seem to know has a name.");
          y(V, ie);
        };
        J(re, (V) => {
          n(a).matching ? V(oe) : n(d).likely.length ? V(Me, 1) : V(Oe, -1);
        });
      }
      var we = g(fe, 2);
      ht(we, 17, () => n(h).slice(0, n(i)), (V) => V.grp, (V, ie) => {
        r_(V, {
          get group() {
            return n(ie);
          },
          get busy() {
            return n(s);
          },
          onanswer: _,
          onfail: v
        });
      });
      var Se = g(we, 2), Ne = f(Se);
      {
        var We = (V) => {
          var ie = T_();
          X("click", ie, () => w(i, n(i) + Ui)), y(V, ie);
        };
        J(Ne, (V) => {
          n(h).length > n(i) && V(We);
        });
      }
      var ve = g(Ne, 2);
      {
        var Te = (V) => {
          var ie = A_(), He = f(ie);
          I((nt) => N(He, `Include ${nt ?? ""} who look like strangers`), [() => vt(n(d).others.length)]), X("click", ie, () => w(c, !0)), y(V, ie);
        };
        J(ve, (V) => {
          n(d).others.length && !n(c) && V(Te);
        });
      }
      I(() => N(se, n(a).people.length ? "Who else is here" : "Who is here")), y(B, de);
    };
    J(D, (B) => {
      n(a) === null ? B(R) : n(a).ready ? n(u) ? B(z, 2) : B(G, -1) : B(F, 1);
    });
  }
  y(e, k), Mt();
}
zt(["click"]);
_v();
kl();
const C_ = { "/add": ph, "/people": z_ };
Yd(C_[location.pathname] ?? G0, { target: document.getElementById("app") });
