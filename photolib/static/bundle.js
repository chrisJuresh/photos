var ol = Array.isArray, mf = Array.prototype.indexOf, Wo = Array.prototype.includes, ll = Array.from, wf = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, _f = Object.getOwnPropertyDescriptors, yu = Object.prototype, bf = Array.prototype, gi = Object.getPrototypeOf, Gi = Object.isExtensible;
function Ss(n) {
  return typeof n == "function";
}
const $t = () => {
};
function yf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function xu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function pi(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function cs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Un = 2, Cs = 4, il = 8, ku = 1 << 24, za = 16, Ca = 32, _r = 64, Hl = 128, Oa = 512, Ln = 1024, Nn = 2048, qa = 4096, ia = 8192, xa = 16384, ps = 32768, ql = 1 << 25, br = 65536, Uo = 1 << 17, xf = 1 << 18, Hs = 1 << 19, kf = 1 << 20, Qa = 1 << 25, vs = 65536, Yo = 1 << 21, As = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), Su = Symbol("legacy props"), Sf = Symbol(""), Mu = Symbol("attributes"), Wl = Symbol("class"), Ul = Symbol("style"), Yl = Symbol("text"), Io = Symbol("form reset"), wo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Mf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Eu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ef() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Tf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Af(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Rf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Pf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Of(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Lf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Nf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function If() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Df = 1, jf = 2, Tu = 4, Ff = 8, Bf = 16, Hf = 1, qf = 4, Wf = 8, Uf = 16, Yf = 1, Kf = 2, Gf = 4, Au = 1, Xf = 2, Cn = Symbol("uninitialized"), Vf = "http://www.w3.org/1999/xhtml";
function Jf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Zf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Qf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ru(n) {
  return n === this.v;
}
function $f(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Pu(n) {
  return !$f(n, this.v);
}
const ev = [];
function Xi(n, t = !1, a = !1) {
  return Do(n, /* @__PURE__ */ new Map(), "", ev, null, a);
}
function Do(n, t, a, r, s = null, o = !1) {
  if (typeof n == "object" && n !== null) {
    var l = t.get(n);
    if (l !== void 0) return l;
    if (n instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(n)
    );
    if (n instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(n)
    );
    if (ol(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Do(u, t, a, r, null, o));
      }
      return i;
    }
    if (gi(n) === yu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Do(
          // @ts-expect-error
          n[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (n instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(n)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    n.toJSON == "function" && !o)
      return Do(
        /** @type {T & { toJSON(): any } } */
        n.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        n
      );
  }
  if (n instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      n
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(n)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      n
    );
  }
}
let Xn = null;
function Ls(n) {
  Xn = n;
}
function Dt(n, t = !1, a) {
  Xn = {
    p: Xn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Gt
    ),
    l: null
  };
}
function jt(n) {
  var t = (
    /** @type {ComponentContext} */
    Xn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Zu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Xn = t.p, n ?? /** @type {T} */
  {};
}
function zu() {
  return !0;
}
let ss = [];
function Ou() {
  var n = ss;
  ss = [], yf(n);
}
function Fa(n) {
  if (ss.length === 0 && !io) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && Ou();
    });
  }
  ss.push(n);
}
function tv() {
  for (; ss.length > 0; )
    Ou();
}
function Cu(n) {
  var t = Gt;
  if (t === null)
    return Qt.f |= Or, n;
  if ((t.f & ps) === 0 && (t.f & Cs) === 0)
    throw n;
  Pr(n, t);
}
function Pr(n, t) {
  if (!(t !== null && (t.f & xa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Hl) !== 0) {
        if ((t.f & ps) === 0)
          throw n;
        try {
          t.b.error(n);
          return;
        } catch (a) {
          n = a;
        }
      }
      t = t.parent;
    }
    throw n;
  }
}
const nv = -7169;
function An(n, t) {
  n.f = n.f & nv | t;
}
function mi(n) {
  (n.f & Oa) !== 0 || n.deps === null ? An(n, Ln) : An(n, qa);
}
function Lu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Un) === 0 || (t.f & vs) === 0 || (t.f ^= vs, Lu(
        /** @type {Derived} */
        t.deps
      ));
}
function Nu(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & qa) !== 0 && a.add(n), Lu(n.deps), An(n, Ln);
}
let To = !1;
function av(n) {
  var t = To;
  try {
    return To = !1, [n(), To];
  } finally {
    To = t;
  }
}
function cl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Fa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Vi = !1;
function rv() {
  Vi || (Vi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Io]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function sv(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  yo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function nr(n) {
  var t = Qt, a = Gt;
  La(null), tr(null);
  try {
    return n();
  } finally {
    La(t), tr(a);
  }
}
function Iu(n, t, a, r = a) {
  n.addEventListener(t, () => nr(a));
  const s = (
    /** @type {any} */
    n[Io]
  );
  s ? n[Io] = () => {
    s(), r(!0);
  } : n[Io] = () => r(!0), rv();
}
function Du(n) {
  let t = 0, a = hs(0), r;
  return () => {
    xi() && (e(a), xo(() => (t === 0 && (r = pn(() => n(() => co(a)))), t += 1, () => {
      Fa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, co(a));
      });
    })));
  };
}
var ov = br | Hs;
function lv(n, t, a, r) {
  new iv(n, t, a, r);
}
class iv {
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
  #w = Du(() => (this.#d = hs(this.#g), () => {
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
        Gt
      );
      l.b = this, l.f |= Hl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ws(() => {
      this.#v();
    }, ov);
  }
  #m() {
    try {
      this.#o = Ra(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    Fa(s), a && (this.#i = Ra(() => {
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
  #_(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Qf();
        return;
      }
      a = !0, r && If(), this.#i !== null && ds(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Pr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Ra(() => t(this.#e)), Fa(() => {
      var a = this.#s = document.createDocumentFragment(), r = pr();
      a.append(r), this.#o = this.#h(() => Ra(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#b(
        /** @type {Batch} */
        Kt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ra(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Si(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ra(() => a(this.#e));
      } else
        this.#b(
          /** @type {Batch} */
          Kt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #b(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Nu(t, this.#f, this.#p);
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
    var a = Gt, r = Qt, s = Xn;
    tr(this.#r), La(this.#r), Ls(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return Cu(o), null;
    } finally {
      tr(a), La(r), Ls(s);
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
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && ds(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
      this.#u = !1, this.#d && Ns(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#w(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Kt?.is_fork ? (this.#o && Kt.skip_effect(this.#o), this.#a && Kt.skip_effect(this.#a), this.#i && Kt.skip_effect(this.#i), Kt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (ma(this.#o), this.#o = null), this.#a && (ma(this.#a), this.#a = null), this.#i && (ma(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Ra(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= Hl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Pr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Fa(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Pr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Pr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function cv(n, t, a, r) {
  const s = vo;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), c = uv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (k) {
        Pr(k, i);
      }
      Ko();
    }
  }
  var m = ju();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ dv(w))).then(d).catch((w) => Pr(w, i)).finally(m);
  }
  u ? u.then(() => {
    c(), h(), Ko();
  }) : h();
}
function uv() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = Qt, a = Xn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(n), La(t), Ls(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Ko(n = !0) {
  tr(null), La(null), Ls(null), n && Kt?.deactivate();
}
function ju() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = n.b, a = (
    /** @type {Batch} */
    Kt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function vo(n) {
  var t = Un | Nn;
  return Gt !== null && (Gt.f |= Hs), {
    ctx: Xn,
    deps: null,
    effects: null,
    equals: Ru,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const to = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function dv(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && Ef();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = hs(
    /** @type {V} */
    Cn
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return Ev(() => {
    var c = (
      /** @type {Effect} */
      Gt
    ), u = xu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== wo && u.reject(w);
      }).finally(Ko);
    } catch (w) {
      u.reject(w), Ko();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((c.f & ps) !== 0)
        var m = ju();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(to);
      else
        for (const w of i.values())
          w.reject(to);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (w, k = void 0) => {
      m?.(), i.delete(u), k !== to && (d.activate(), k ? (o.f |= Or, Ns(o, k)) : ((o.f & Or) !== 0 && (o.f ^= Or), Ns(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), yo(() => {
    for (const c of i)
      c.reject(to);
  }), new Promise((c) => {
    function u(d) {
      function m() {
        d === s ? c(o) : u(s);
      }
      d.then(m, m);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(n) {
  const t = /* @__PURE__ */ vo(n);
  return nd(t), t;
}
// @__NO_SIDE_EFFECTS__
function _o(n) {
  const t = /* @__PURE__ */ vo(n);
  return t.equals = Pu, t;
}
function fv(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      ma(
        /** @type {Effect} */
        t[a]
      );
  }
}
function wi(n) {
  var t, a = Gt, r = n.parent;
  if (!yr && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ia)) !== 0)
    return Jf(), n.v;
  tr(r);
  try {
    n.f &= ~vs, fv(n), t = od(n);
  } finally {
    tr(a);
  }
  return t;
}
function Fu(n) {
  var t = wi(n);
  if (!n.equals(t) && (n.wv = rd(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), Kl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Ln);
    return;
  }
  yr || (Ba !== null ? (xi() || Kt?.is_fork) && Ba.set(n, t) : mi(n));
}
function vv(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && nr(() => {
        t.ac.abort(wo), t.ac = null;
      }), t.fn !== null && (t.teardown = $t), ho(t, 0), ki(t));
}
function Bu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Is(t);
}
let wl = null, ws = null, Kt = null, Kl = null, Ba = null, Gl = null, io = !1, _l = !1, Ms = null, jo = null;
var Ji = 0;
let hv = 1;
class Lr {
  id = hv++;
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
    ws === null ? wl = ws = this : (ws.#t = this, this.#n = ws), ws = this;
  }
  #w() {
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
        An(s, Nn), a(s);
      for (s of r.m)
        An(s, qa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ji++ > 1e3 && (this.#h(), pv());
    for (const c of this.#c)
      this.#u.delete(c), An(c, Nn), this.schedule(c);
    for (const c of this.#u)
      An(c, qa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ms = [], r = [], s = jo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Wu(c), this.#w() || this.discard(), u;
      }
    if (Kt = null, s.length > 0) {
      var o = Lr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ms = null, jo = null, this.#w()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        qu(c, u);
      s.length > 0 && /** @type {unknown} */
      Kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Kl = this, Zi(r), Zi(a), Kl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Kt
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
    t.f ^= Ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Ca | _r)) !== 0, i = l && (o & Ln) !== 0, c = i || (o & ia) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Ln : (o & Cs) !== 0 ? a.push(s) : ko(s) && ((o & za) !== 0 && this.#u.add(s), Is(s));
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
  #_() {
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
      if (s !== null && !((r.f & Un) !== 0 && (r.f & (Nn | qa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Un) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (As | za) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, Nn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Nu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), Ba?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Ba = null;
  }
  flush() {
    try {
      _l = !0, Kt = this, this.#m();
    } finally {
      Ji = 0, Gl = null, Ms = null, jo = null, _l = !1, Kt = null, Ba = null, us.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(to);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #b() {
    for (let m = wl; m !== null; m = m.#t) {
      var t = m.id < this.id, a = [];
      for (const [h, [w, k]] of this.current) {
        if (m.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(h)[0]
          );
          if (t && w !== r)
            m.current.set(h, [w, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, w] of this.async_deriveds) {
          const k = m.async_deriveds.get(h);
          k && w.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...m.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        m.current.get(h)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && m.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              m.unskip_effect(h, (w) => {
                (w.f & (za | As)) !== 0 ? m.schedule(w) : m.#v([w]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Hu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([h, w]) => {
            const k = this.current.get(h);
            return k ? k[0] !== w[0] || k[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (xa | ia | Uo)) === 0 && _i(h, u, i) && ((h.f & (As | za)) !== 0 ? (An(h, Nn), m.schedule(h)) : m.#c.add(h));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var d of m.#s)
              m.#y(d, [], []);
            m.#s = [];
          }
          m.deactivate();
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
    this.#d || (this.#d = !0, Fa(() => {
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
    return (this.#i ??= xu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Lr();
      !_l && !io && Fa(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Ba = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Gl = t, t.b?.is_pending && (t.f & (Cs | il | ku)) !== 0 && (t.f & ps) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ms !== null && a === Gt && (Qt === null || (Qt.f & Un) === 0))
        return;
      if ((r & (_r | Ca)) !== 0) {
        if ((r & Ln) === 0)
          return;
        a.f ^= Ln;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? wl = a : t.#t = a, a === null ? ws = t : a.#n = t, this.linked = !1;
    }
  }
}
function gv(n) {
  var t = io;
  io = !0;
  try {
    for (var a; ; ) {
      if (tv(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    io = t;
  }
}
function pv() {
  try {
    zf();
  } catch (n) {
    Pr(n, Gl);
  }
}
let dr = null;
function Zi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (xa | ia)) === 0 && ko(r) && (dr = /* @__PURE__ */ new Set(), Is(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && $u(r), dr?.size > 0)) {
        us.clear();
        for (const s of dr) {
          if ((s.f & (xa | ia)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (xa | ia)) === 0 && Is(c);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function Hu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Un) !== 0 ? Hu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (As | za)) !== 0 && (o & Nn) === 0 && _i(s, t, r) && (An(s, Nn), bi(
        /** @type {Effect} */
        s
      ));
    }
}
function _i(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Wo.call(t, s))
        return !0;
      if ((s.f & Un) !== 0 && _i(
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
  return a.set(n, !1), !1;
}
function bi(n) {
  Kt.schedule(n);
}
function qu(n, t) {
  if (!((n.f & Ca) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & qa) !== 0 && t.m.push(n), An(n, Ln);
    for (var a = n.first; a !== null; )
      qu(a, t), a = a.next;
  }
}
function Wu(n) {
  An(n, Ln);
  for (var t = n.first; t !== null; )
    Wu(t), t = t.next;
}
let Go = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Uu = !1;
function hs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Ru,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(n, t) {
  const a = hs(n);
  return nd(a), a;
}
// @__NO_SIDE_EFFECTS__
function mv(n, t = !1, a = !0) {
  const r = hs(n);
  return t || (r.equals = Pu), r;
}
function p(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ha || (Qt.f & Uo) !== 0) && zu() && (Qt.f & (Un | za | As | Uo)) !== 0 && (er === null || !er.has(n)) && Nf();
  let r = a ? Ut(t) : t;
  return Ns(n, r, jo);
}
function Ns(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, yr ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Un) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && wi(s), Ba === null && mi(s);
    }
    n.wv = rd(), Yu(n, Nn, a), Gt !== null && (Gt.f & Ln) !== 0 && (Gt.f & (Ca | _r)) === 0 && (Ta === null ? Rv([n]) : Ta.push(n)), !r.is_fork && Go.size > 0 && !Uu && wv();
  }
  return t;
}
function wv() {
  Uu = !1;
  for (const n of Go) {
    (n.f & Ln) !== 0 && An(n, qa);
    let t;
    try {
      t = ko(n);
    } catch {
      t = !0;
    }
    t && Is(n);
  }
  Go.clear();
}
function yi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return p(n, a), r;
}
function co(n) {
  p(n, n.v + 1);
}
function Yu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Nn) === 0;
      if (c && An(l, t), (i & Uo) !== 0)
        Go.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Un) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ba?.delete(u), (i & vs) === 0 && (i & Oa && (Gt === null || (Gt.f & Yo) === 0) && (l.f |= vs), Yu(u, qa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & za) !== 0 && dr !== null && dr.add(d), a !== null ? a.push(d) : bi(d);
      }
    }
}
function Ut(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = gi(n);
  if (t !== yu && t !== bf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = ol(n), s = /* @__PURE__ */ V(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var c = Qt, u = fs;
    La(null), ec(o);
    var d = i();
    return La(c), ec(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Cf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var m = /* @__PURE__ */ V(u.value);
          return a.set(c, m), m;
        }) : p(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Cn));
            a.set(c, d), co(s);
          }
        } else
          p(u, Cn), co(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return n;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || zr(i, c)?.writable) && (d = l(() => {
          var w = Ut(m ? i[c] : Cn), k = /* @__PURE__ */ V(w);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Cn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var m = a.get(c), h = m?.v;
          if (m !== void 0 && h !== Cn)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Cr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Gt !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Ut(i[c]) : Cn, w = /* @__PURE__ */ V(h);
            return w;
          }), a.set(c, u));
          var m = e(u);
          if (m === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), h = c in i;
        if (r && c === "length")
          for (var w = u; w < /** @type {Source<number>} */
          m.v; w += 1) {
            var k = a.get(w + "");
            k !== void 0 ? p(k, Cn) : w in i && (k = l(() => /* @__PURE__ */ V(Cn)), a.set(w + "", k));
          }
        if (m === void 0)
          (!h || zr(i, c)?.writable) && (m = l(() => /* @__PURE__ */ V(void 0)), p(m, Ut(u)), a.set(c, m));
        else {
          h = m.v !== Cn;
          var _ = l(() => Ut(u));
          p(m, _);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= x.v && p(x, S + 1);
          }
          co(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var h = a.get(m);
          return h === void 0 || h.v !== Cn;
        });
        for (var [u, d] of a)
          d.v !== Cn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Lf();
      }
    }
  );
}
function Qi(n) {
  try {
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function _v(n, t) {
  return Object.is(Qi(n), Qi(t));
}
var mn, Ku, Gu, Xu, Vu;
function bv() {
  if (mn === void 0) {
    mn = window, Ku = document, Gu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Xu = zr(t, "firstChild").get, Vu = zr(t, "nextSibling").get, Gi(n) && (n[Wl] = void 0, n[Mu] = null, n[Ul] = void 0, n.__e = void 0), Gi(a) && (a[Yl] = void 0);
  }
}
function pr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function fr(n) {
  return (
    /** @type {TemplateNode | null} */
    Xu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  return (
    /** @type {TemplateNode | null} */
    Vu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ fr(n);
}
function Xe(n, t = !1) {
  {
    var a = /* @__PURE__ */ fr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ bo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ bo(r);
  return r;
}
function yv(n) {
  n.textContent = "";
}
function Ju() {
  return !1;
}
function xv(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function kv(n) {
  Gt === null && (Qt === null && Pf(), Rf()), yr && Af();
}
function Sv(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function xr(n, t) {
  var a = Gt;
  a !== null && (a.f & ia) !== 0 && (n |= ia);
  var r = {
    ctx: Xn,
    deps: null,
    nodes: null,
    f: n | Nn | Oa,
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
  Kt?.register_created_effect(r);
  var s = r;
  if ((n & Cs) !== 0)
    Ms !== null ? Ms.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Is(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Hs) === 0 && (s = s.first, (n & za) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && Sv(s, a), Qt !== null && (Qt.f & Un) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function xi() {
  return Qt !== null && !Ha;
}
function yo(n) {
  const t = xr(il, null);
  return An(t, Ln), t.teardown = n, t;
}
function zt(n) {
  kv();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !Qt && (t & Ca) !== 0 && Xn !== null && !Xn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Xn
    );
    (r.e ??= []).push(n);
  } else
    return Zu(n);
}
function Zu(n) {
  return xr(Cs | kf, n);
}
function Mv(n) {
  Lr.ensure();
  const t = xr(_r | Hs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function qs(n) {
  return xr(Cs, n);
}
function Ev(n) {
  return xr(As | Hs, n);
}
function xo(n, t = 0) {
  return xr(il | t, n);
}
function I(n, t = [], a = [], r = []) {
  cv(r, t, a, (s) => {
    xr(il, () => {
      n(...s.map(e));
    });
  });
}
function Ws(n, t = 0) {
  var a = xr(za | t, n);
  return a;
}
function Ra(n) {
  return xr(Ca | Hs, n);
}
function Qu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = yr, r = Qt;
    $i(!0), La(null);
    try {
      t.call(null);
    } finally {
      $i(a), La(r);
    }
  }
}
function ki(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && nr(() => {
      s.abort(wo);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : ma(a, t), a = r;
  }
}
function Tv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Ca) === 0 && ma(t), t = a;
  }
}
function ma(n, t = !0) {
  var a = !1;
  (t || (n.f & xf) !== 0) && n.nodes !== null && n.nodes.end !== null && (Av(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= ql, ki(n, t && !a), ho(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Qu(n), n.f ^= ql, n.f |= xa;
  var s = n.parent;
  s !== null && s.first !== null && $u(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Av(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ bo(n);
    n.remove(), n = a;
  }
}
function $u(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ds(n, t, a = !0) {
  var r = [];
  ed(n, r, !0);
  var s = () => {
    a && ma(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function ed(n, t, a) {
  if ((n.f & ia) === 0) {
    n.f ^= ia;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & _r) === 0) {
        var l = (s.f & br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Ca) !== 0 && (n.f & za) !== 0;
        ed(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Xo(n) {
  td(n, !0);
}
function td(n, t) {
  if ((n.f & ia) !== 0) {
    n.f ^= ia, (n.f & Ln) === 0 && (An(n, Nn), Lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & Ca) !== 0;
      td(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Si(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ bo(a);
      t.append(a), a = s;
    }
}
let Fo = !1, yr = !1;
function $i(n) {
  yr = n;
}
let Qt = null, Ha = !1;
function La(n) {
  Qt = n;
}
let Gt = null;
function tr(n) {
  Gt = n;
}
let er = null;
function nd(n) {
  Qt !== null && (er ??= /* @__PURE__ */ new Set()).add(n);
}
let ga = null, ya = 0, Ta = null;
function Rv(n) {
  Ta = n;
}
let ad = 1, os = 0, fs = os;
function ec(n) {
  fs = n;
}
function rd() {
  return ++ad;
}
function ko(n) {
  var t = n.f;
  if ((t & Nn) !== 0)
    return !0;
  if (t & Un && (n.f &= ~vs), (t & qa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ko(
        /** @type {Derived} */
        o
      ) && Fu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Oa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ba === null && An(n, Ln);
  }
  return !1;
}
function sd(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(er !== null && er.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Un) !== 0 ? sd(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, Nn) : (o.f & Ln) !== 0 && An(o, qa), bi(
        /** @type {Effect} */
        o
      ));
    }
}
function od(n) {
  var t = ga, a = ya, r = Ta, s = Qt, o = er, l = Xn, i = Ha, c = fs, u = n.f;
  ga = /** @type {null | Value[]} */
  null, ya = 0, Ta = null, Qt = (u & (Ca | _r)) === 0 ? n : null, er = null, Ls(n.ctx), Ha = !1, fs = ++os, n.ac !== null && (nr(() => {
    n.ac.abort(wo);
  }), n.ac = null);
  try {
    n.f |= Yo;
    var d = (
      /** @type {Function} */
      n.fn
    ), m = d();
    n.f |= ps;
    var h = n.deps, w = Kt?.is_fork;
    if (ga !== null) {
      var k;
      if (w || ho(n, ya), h !== null && ya > 0)
        for (h.length = ya + ga.length, k = 0; k < ga.length; k++)
          h[ya + k] = ga[k];
      else
        n.deps = h = ga;
      if (xi() && (n.f & Oa) !== 0)
        for (k = ya; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !w && h !== null && ya < h.length && (ho(n, ya), h.length = ya);
    if (zu() && Ta !== null && !Ha && h !== null && (n.f & (Un | qa | Nn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ta.length; k++)
        sd(
          Ta[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (os++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = os;
      if (t !== null)
        for (const _ of t)
          _.rv = os;
      Ta !== null && (r === null ? r = Ta : r.push(.../** @type {Source[]} */
      Ta));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), m;
  } catch (_) {
    return Cu(_);
  } finally {
    n.f ^= Yo, ga = t, ya = a, Ta = r, Qt = s, er = o, Ls(l), Ha = i, fs = c;
  }
}
function Pv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = mf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Un) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ga === null || !Wo.call(ga, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Oa) !== 0 && (o.f ^= Oa, o.f &= ~vs), o.v !== Cn && mi(o), o.ac !== null && nr(() => {
      o.ac.abort(wo), o.ac = null, An(o, Nn);
    }), vv(o), ho(o, 0);
  }
}
function ho(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Pv(n, a[r]);
}
function Is(n) {
  var t = n.f;
  if ((t & xa) === 0) {
    An(n, Ln);
    var a = Gt, r = Fo;
    Gt = n, Fo = (t & (Ca | _r)) === 0;
    try {
      (t & (za | ku)) !== 0 ? Tv(n) : ki(n), Qu(n);
      var s = od(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = ad;
      var o;
    } finally {
      Fo = r, Gt = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), gv();
}
function e(n) {
  var t = n.f, a = (t & Un) !== 0;
  if (Qt !== null && !Ha) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Yo) !== 0)
        n.rv < os && (n.rv = os, ga === null && s !== null && s[ya] === n ? ya++ : ga === null ? ga = [n] : ga.push(n));
      else {
        Qt.deps ??= [], Wo.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Wo.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (yr && us.has(n))
    return us.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (yr) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || id(l)) && (i = wi(l)), us.set(l, i), i;
    }
    var c = (l.f & Oa) === 0 && !Ha && Qt !== null && (Fo || (Qt.f & Oa) !== 0), u = (l.f & ps) === 0;
    ko(l) && (c && (l.f |= Oa), Fu(l)), c && !u && (Bu(l), ld(l));
  }
  if (Ba?.has(n))
    return Ba.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function ld(n) {
  if (n.f |= Oa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Un) !== 0 && (t.f & Oa) === 0 && (Bu(
        /** @type {Derived} */
        t
      ), ld(
        /** @type {Derived} */
        t
      ));
}
function id(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Un) !== 0 && id(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function pn(n) {
  var t = Ha;
  try {
    return Ha = !0, n();
  } finally {
    Ha = t;
  }
}
const zv = ["touchstart", "touchmove"];
function Ov(n) {
  return zv.includes(n);
}
const no = Symbol("events"), cd = /* @__PURE__ */ new Set(), Xl = /* @__PURE__ */ new Set();
function ud(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Vl.call(t, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Fa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Cv(n, t, a, r = {}) {
  var s = ud(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = ud(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && yo(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[no] ??= {})[n] = a;
}
function qt(n) {
  for (var t = 0; t < n.length; t++)
    cd.add(n[t]);
  for (var a of Xl)
    a(n);
}
let tc = null;
function Vl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  tc = n;
  var l = 0, i = tc === n && n[no];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[no] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    wf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, m = Gt;
    La(null), tr(null);
    try {
      for (var h, w = []; o !== null && o !== t; ) {
        try {
          var k = o[no]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (_) {
          h ? w.push(_) : h = _;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let _ of w)
          queueMicrotask(() => {
            throw _;
          });
        throw h;
      }
    } finally {
      n[no] = t, delete n.currentTarget, La(d), tr(m);
    }
  }
}
const Lv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Nv(n) {
  return (
    /** @type {string} */
    Lv?.createHTML(n) ?? n
  );
}
function dd(n) {
  var t = xv("template");
  return t.innerHTML = Nv(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ds(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & Au) !== 0, r = (t & Xf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = dd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Gu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ds(i, c);
    } else
      Ds(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Iv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Au) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        dd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ fr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ fr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ fr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ fr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ds(d, m);
    } else
      Ds(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Vn(n, t) {
  return /* @__PURE__ */ Iv(n, t, "svg");
}
function fn(n = "") {
  {
    var t = pr(n + "");
    return Ds(t, t), t;
  }
}
function ea() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = pr();
  return n.append(t, a), Ds(t, a), n;
}
function b(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Jl = !0;
function N(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Yl] ??= n.nodeValue) && (n[Yl] = a, n.nodeValue = `${a}`);
}
function Dv(n, t) {
  return jv(n, t);
}
const Ao = /* @__PURE__ */ new Map();
function jv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  bv();
  var c = void 0, u = Mv(() => {
    var d = a ?? t.appendChild(pr());
    lv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        Dt({});
        var k = (
          /** @type {ComponentContext} */
          Xn
        );
        o && (k.c = o), s && (r.$$events = s), Jl = l, c = n(w, r) || {}, Jl = !0, jt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), h = (w) => {
      for (var k = 0; k < w.length; k++) {
        var _ = w[k];
        if (!m.has(_)) {
          m.add(_);
          var g = Ov(_);
          for (const R of [t, document]) {
            var x = Ao.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Ao.set(R, x));
            var S = x.get(_);
            S === void 0 ? (R.addEventListener(_, Vl, { passive: g }), x.set(_, 1)) : x.set(_, S + 1);
          }
        }
      }
    };
    return h(ll(cd)), Xl.add(h), () => {
      for (var w of m)
        for (const g of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Ao.get(g)
          ), _ = (
            /** @type {number} */
            k.get(w)
          );
          --_ == 0 ? (g.removeEventListener(w, Vl), k.delete(w), k.size === 0 && Ao.delete(g)) : k.set(w, _);
        }
      Xl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Fv.set(c, u), c;
}
let Fv = /* @__PURE__ */ new WeakMap();
class ul {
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
        Xo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Xo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (ma(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Si(l, u), u.append(pr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            ma(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ds(l, i, !1)) : i();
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
      a.includes(r) || (ma(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Kt
    ), s = Ju();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = pr();
        o.append(l), this.#t.set(t, {
          effect: Ra(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ra(() => a(this.anchor))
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
function K(n, t, a = !1) {
  var r = new ul(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ws(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Bv = Symbol("NaN");
function go(n, t, a) {
  var r = new ul(n);
  Ws(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Bv), r.ensure(s, a);
  });
}
function ja(n, t) {
  return t;
}
function Hv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let m = t[i];
    ds(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Zl(n, ll(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      yv(d), d.append(u), n.items.clear();
    }
    Zl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Zl(n, t, a = !0) {
  var r;
  if (n.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of n.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          n.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= Qa;
      const l = document.createDocumentFragment();
      Si(o, l);
    } else
      ma(t[s], a);
  }
}
var nc;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Tu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(pr());
  }
  var d = null, m = /* @__PURE__ */ _o(() => {
    var R = a();
    return (
      /** @type {V[]} */
      ol(R) ? R : R == null ? [] : ll(R)
    );
  }), h, w = /* @__PURE__ */ new Map(), k = !0;
  function _(R) {
    (S.effect.f & xa) === 0 && (S.pending.delete(R), S.fallback = d, qv(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? Xo(d) : (d.f ^= Qa, ao(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var x = Ws(() => {
    h = /** @type {V[]} */
    e(m);
    for (var R = h.length, C = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Kt
    ), T = Ju(), z = 0; z < R; z += 1) {
      var O = h[z], L = r(O, z), E = k ? null : i.get(L);
      E ? (E.v && Ns(E.v, O), E.i && Ns(E.i, z), T && D.unskip_effect(E.e)) : (E = Wv(
        i,
        k ? l : nc ??= pr(),
        O,
        L,
        z,
        s,
        t,
        a
      ), k || (E.e.f |= Qa), i.set(L, E)), C.add(L);
    }
    if (R === 0 && o && !d && (k ? d = Ra(() => o(l)) : (d = Ra(() => o(nc ??= pr())), d.f |= Qa)), R > C.size && Tf(), !k)
      if (w.set(D, C), T) {
        for (const [F, H] of i)
          C.has(F) || D.skip_effect(H.e);
        D.oncommit(_), D.ondiscard(g);
      } else
        _(D);
    e(m);
  }), S = { effect: x, items: i, pending: w, outrogroups: null, fallback: d };
  k = !1;
}
function Qs(n) {
  for (; n !== null && (n.f & Ca) === 0; )
    n = n.next;
  return n;
}
function qv(n, t, a, r, s) {
  var o = (r & Ff) !== 0, l = t.length, i = n.items, c = Qs(n.effect.first), u, d = null, m, h = [], w = [], k, _, g, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], _ = s(k, x), g = /** @type {EachItem} */
      i.get(_).e, (g.f & Qa) === 0 && (g.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(g));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], _ = s(k, x), g = /** @type {EachItem} */
    i.get(_).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(g), E.done.delete(g);
    if ((g.f & ia) !== 0 && (Xo(g), o && (g.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Qa) !== 0)
      if (g.f ^= Qa, g === c)
        ao(g, null, a);
      else {
        var S = d ? d.next : c;
        g === n.effect.last && (n.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Tr(n, d, g), Tr(n, g, S), ao(g, S, a), d = g, h = [], w = [], c = Qs(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < w.length) {
          var R = w[0], C;
          d = R.prev;
          var D = h[0], T = h[h.length - 1];
          for (C = 0; C < h.length; C += 1)
            ao(h[C], R, a);
          for (C = 0; C < w.length; C += 1)
            u.delete(w[C]);
          Tr(n, D.prev, T.next), Tr(n, d, D), Tr(n, T, R), c = R, d = T, x -= 1, h = [], w = [];
        } else
          u.delete(g), ao(g, c, a), Tr(n, g.prev, g.next), Tr(n, g, d === null ? n.effect.first : d.next), Tr(n, d, g), d = g;
        continue;
      }
      for (h = [], w = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = Qs(c.next);
      if (c === null)
        continue;
    }
    (g.f & Qa) === 0 && h.push(g), d = g, c = Qs(g.next);
  }
  if (n.outrogroups !== null) {
    for (const E of n.outrogroups)
      E.pending.size === 0 && (Zl(n, ll(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (g of u)
        (g.f & ia) === 0 && z.push(g);
    for (; c !== null; )
      (c.f & ia) === 0 && c !== n.fallback && z.push(c), c = Qs(c.next);
    var O = z.length;
    if (O > 0) {
      var L = (r & Tu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < O; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < O; x += 1)
          z[x].nodes?.a?.fix();
      }
      Hv(n, z, L);
    }
  }
  o && Fa(() => {
    if (m !== void 0)
      for (g of m)
        g.nodes?.a?.apply();
  });
}
function Wv(n, t, a, r, s, o, l, i) {
  var c = (l & Df) !== 0 ? (l & Bf) === 0 ? /* @__PURE__ */ mv(a, !1, !1) : hs(a) : null, u = (l & jf) !== 0 ? hs(s) : null;
  return {
    v: c,
    i: u,
    e: Ra(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ao(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ bo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function So(n, t, ...a) {
  var r = new ul(n);
  Ws(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Uv(n, t, a) {
  var r = new ul(n);
  Ws(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Yv = () => performance.now(), vr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Yv(),
  tasks: /* @__PURE__ */ new Set()
};
function fd() {
  const n = vr.now();
  vr.tasks.forEach((t) => {
    t.c(n) || (vr.tasks.delete(t), t.f());
  }), vr.tasks.size !== 0 && vr.tick(fd);
}
function Kv(n) {
  let t;
  return vr.tasks.size === 0 && vr.tick(fd), {
    promise: new Promise((a) => {
      vr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      vr.tasks.delete(t);
    }
  };
}
function Ro(n, t) {
  nr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Gv(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function ac(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Gv(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Xv = (n) => n;
function Vv(n, t, a) {
  var r = (
    /** @type {Effect} */
    Gt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = Vo(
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
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: m } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = m;
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var k = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            h.transform = h.transform ? `${h.transform} ${k}` : k;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function ka(n, t, a, r) {
  var s = (n & Yf) !== 0, o = (n & Kf) !== 0, l = s && o, i = (n & Gf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, h, w;
  function k() {
    return nr(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        w?.abort(), w?.reset?.();
        return;
      }
      o || h?.abort(), h = Vo(
        t,
        k(),
        w,
        1,
        () => {
          Ro(t, "introstart");
        },
        () => {
          Ro(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, w = Vo(
        t,
        k(),
        h,
        0,
        () => {
          Ro(t, "outrostart");
        },
        () => {
          Ro(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), w?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((g.nodes.t ??= []).push(_), s && Jl) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & br) !== 0; )
        for (; (S = S.parent) && (S.f & za) === 0; )
          ;
      x = !S || (S.f & ps) !== 0;
    }
    x && qs(() => {
      pn(() => _.in());
    });
  }
}
function Vo(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ss(t)) {
    var i, c = !1;
    return Fa(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Vo(n, x, a, r, s, o);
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
      abort: $t,
      deactivate: $t,
      reset: $t,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: m, easing: h = Xv } = t;
  var w = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var k = ac(d(0, 1));
    w.push(k, k);
  }
  var _ = () => 1 - r, g = n.animate(w, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), C = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var T = Math.ceil(R / 16.666666666666668), z = 0; z <= T; z += 1) {
          var O = x + S * h(z / T), L = ac(d(O, 1 - O));
          C.push(L), D ||= L.overflow === "hidden";
        }
      D && (n.style.overflow = "hidden"), _ = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return x + S * h(E / R);
      }, m && Kv(() => {
        if (g.playState !== "running") return !1;
        var E = _();
        return m(E, 1 - E), !0;
      });
    }
    g = n.animate(C, { duration: R, fill: "forwards" }), g.onfinish = () => {
      _ = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && m?.(1, 0);
    },
    t: () => _()
  };
}
function Rn(n, t, a) {
  qs(() => {
    var r = pn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function vd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = vd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Jv() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = vd(n)) && (r && (r += " "), r += t);
  return r;
}
function dl(n) {
  return typeof n == "object" ? Jv(n) : n ?? "";
}
const rc = [...` 	
\r\f \v\uFEFF`];
function Zv(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || rc.includes(r[l - 1])) && (i === r.length || rc.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function sc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Qv(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += sc(r)), s && (a += sc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ye(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Wl]
  );
  if (l !== a || l === void 0) {
    var i = Zv(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Wl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function bl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Vt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Ul]
  );
  if (s !== t) {
    var o = Qv(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Ul] = t;
  } else r && (Array.isArray(r) ? (bl(n, a?.[0], r[0]), bl(n, a?.[1], r[1], "important")) : bl(n, a, r));
  return r;
}
function ro(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!ol(t))
      return Zf();
    for (var r of n.options)
      r.selected = t.includes(oc(r));
    return;
  }
  for (r of n.options) {
    var s = oc(r);
    if (_v(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Po(n) {
  var t = new MutationObserver(() => {
    "__value" in n && ro(n, n.__value);
  });
  t.observe(n, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), yo(() => {
    t.disconnect();
  });
}
function oc(n) {
  return "__value" in n ? n.__value : n.value;
}
const $v = Symbol("is custom element"), eh = Symbol("is html"), th = Mf ? "progress" : "PROGRESS";
function hr(n, t) {
  var a = Mi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== th) || (n.value = t ?? "");
}
function nh(n, t) {
  var a = Mi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ge(n, t, a, r) {
  var s = Mi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Sf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && ah(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Mi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Mu] ??= {
      [$v]: n.nodeName.includes("-"),
      [eh]: n.namespaceURI === Vf
    }
  );
}
var lc = /* @__PURE__ */ new Map();
function ah(n) {
  var t = n.getAttribute("is") || n.nodeName, a = lc.get(t);
  if (a) return a;
  lc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = _f(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = gi(s);
  }
  return a;
}
function gs(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Iu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = yl(n) ? xl(o) : o, a(o), Kt !== null && r.add(Kt), await Nr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  pn(t) == null && n.value && (a(yl(n) ? xl(n.value) : n.value), Kt !== null && r.add(Kt)), xo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    yl(n) && s === xl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function rh(n, t, a = t) {
  Iu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  pn(t) == null && a(n.checked), xo(() => {
    var r = t();
    n.checked = !!r;
  });
}
function yl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function xl(n) {
  return n === "" ? null : +n;
}
class Ei {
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
          Ei.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var sh = /* @__PURE__ */ new Ei({
  box: "border-box"
});
function Ir(n, t, a) {
  var r = sh.observe(n, () => a(n[t]));
  qs(() => (pn(() => a(n[t])), r));
}
function kl(n, t) {
  return n === t || n?.[Cr] === t;
}
function Yn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Xn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return qs(() => {
    var l, i;
    return xo(() => {
      l = i, i = [], pn(() => {
        kl(a(...i), n) || (t(n, ...i), l && kl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & ql; )
        c = c.parent;
      const u = () => {
        i && kl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function oh(n, t, a = t) {
  var r = n === "x", s = () => nr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  xo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), qs(s), yo(() => {
    removeEventListener("scroll", s);
  });
}
function hd(n, t) {
  sv(window, ["resize"], () => nr(() => t(window[n])));
}
const lh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ss(s) && (s = s());
      const o = zr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = zr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Cr || t === Su) return !1;
    for (let a of n.props)
      if (Ss(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ss(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function ih(...n) {
  return new Proxy({ props: n }, lh);
}
function re(n, t, a, r) {
  var s = !0, o = (a & Wf) !== 0, l = (a & Uf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ vo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? pn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let m;
  if (o) {
    var h = Cr in n || Su in n;
    m = zr(n, t)?.set ?? (h && t in n ? (C) => n[t] = C : void 0);
  }
  var w, k = !1;
  o ? [w, k] = av(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), m && (Of(), m(w)));
  var _;
  if (_ = () => {
    var C = (
      /** @type {V} */
      n[t]
    );
    return C === void 0 ? d() : (c = !0, C);
  }, (a & qf) === 0)
    return _;
  if (m) {
    var g = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, D) {
        return arguments.length > 0 ? ((!D || g || k) && m(D ? _() : C), C) : _();
      })
    );
  }
  var x = !1, S = ((a & Hf) !== 0 ? vo : _o)(() => (x = !1, _()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(C, D) {
      if (arguments.length > 0) {
        const T = D ? e(S) : o ? Ut(C) : C;
        return p(S, T), x = !0, i !== void 0 && (i = T), C;
      }
      return yr && x || (R.f & xa) !== 0 ? S.v : e(S);
    })
  );
}
function wn(n) {
  Xn === null && Eu(), zt(() => {
    const t = pn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function ch(n) {
  Xn === null && Eu(), wn(() => () => pn(n));
}
const uh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(uh);
const Ql = "http://www.w3.org/2000/svg", ts = {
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
}, gr = {
  ...ts,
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
}, dh = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: gr },
  { dark: "control", light: "controlLight", base: gr },
  { dark: "ink", light: "inkLight", base: gr },
  { dark: "tally", light: "tallyLight", base: gr },
  { dark: "tallyInk", light: "tallyInkLight", base: gr }
], $l = /* @__PURE__ */ new Set();
let Pa = { ...gr };
function fh() {
  return Pa;
}
function Sl(n) {
  Pa = gh(n), Ti();
  for (const t of $l) t(Pa);
  return Pa;
}
function vh(n) {
  return $l.add(n), () => $l.delete(n);
}
function so(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function hh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(so(n.r, t.r), 0, 255),
    g: qn(so(n.g, t.g), 0, 255),
    b: qn(so(n.b, t.b), 0, 255),
    a: qn(so(n.a, t.a), 0, 1)
  };
}
function gh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(gr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = hh(t[r], s) : a[r] = so(t[r], s);
  return a;
}
function Ea({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function ic(n, t) {
  const a = 0.4 + qn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(t, 0, 100) / 100) };
}
function cc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ph = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function mh(n, t, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const k = w / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const m = [], h = (w, k, _, g) => {
    let x = Math.atan2(w, -k);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(g, _);
    S < 0 && (S += Math.PI * 2);
    const R = Tn(cc(S, a), 3);
    m.push(`rgba(255, 255, 255, ${R}) ${Tn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, k, _] of ph)
    for (let g = 0; g <= u; g++) {
      const [x, S] = d[_ ? u - g : g];
      h(w * (i + x), k * (c + S), w * x ** (r - 1), -k * S ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Tn(cc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Ti() {
  const n = Pa, t = document.documentElement.style, a = ic(n.refFresnelRange, n.refFresnelHardness), r = ic(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ea(n.tint)), t.setProperty("--glass-tint-light", Ea(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ea(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ea(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ea(n.control)), t.setProperty("--glass-ctl-light", Ea(n.controlLight)), t.setProperty("--glass-text-dark", Ea(n.ink)), t.setProperty("--glass-text-light", Ea(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ea(n.tally)), t.setProperty("--glass-tint-tally-light", Ea(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ea(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ea(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(qn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(qn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(qn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function qn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function wh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const _h = 0.75;
function bh(n, t, a) {
  const r = n / 2, s = t / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => wh(h - r, w - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, k = Math.asin(qn(w * w, 0, 1)), _ = Math.asin(qn(Math.sin(k) / c, 0, 1));
    m[h] = Math.tan(k - _) * i;
  }
  return (h, w) => {
    const k = Math.max(-u(h, w), _h);
    if (k >= i) return null;
    const _ = m[Math.round(k / i * d)];
    if (_ === 0) return null;
    const g = 0.75, x = u(h + g, w) - u(h - g, w), S = u(h, w + g) - u(h, w - g), R = Math.hypot(x, S);
    if (R === 0) return null;
    const C = -_ / R;
    return { dx: x * C, dy: S * C };
  };
}
function yh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), h = new Float32Array(d);
  let w = 0;
  for (let _ = 0; _ < o; _++)
    for (let g = 0; g < s; g++) {
      const x = r((g + 0.5) / a, (_ + 0.5) / a);
      if (!x) continue;
      const S = _ * s + g;
      m[S] = x.dx, h[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > w && (w = R);
    }
  const k = w > 0 ? 127 / w : 0;
  for (let _ = 0; _ < d; _++) {
    const g = _ * 4;
    u[g] = 128 + qn(Math.round(m[_] * k), -127, 127), u[g + 1] = 128 + qn(Math.round(h[_] * k), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Ml = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function El(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const xh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _s = null, kh = 0;
function Sh() {
  if (_s) return _s;
  const n = document.createElementNS(Ql, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), _s = document.createElementNS(Ql, "defs"), n.appendChild(_s), document.body.appendChild(n), _s.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${xh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _s;
}
function Pn(n) {
  const t = `glass-refract-${++kh}`, a = document.createElementNS(Ql, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Sh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Pa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Pa.blurEdge ? d : "");
  }
  function w() {
    const D = getComputedStyle(n), T = D.borderTopLeftRadius, z = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Pa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Pa.shapeRadius,
      shapeRoundness: z ? 2 ** z : Pa.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", mh(r, s, w()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const D = w(), T = yh(r, s, o, bh(r, s, D)), z = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + El(T.scale * (1 + z), Ml[0], "r") + El(T.scale, Ml[1], "g") + El(T.scale * (1 - z), Ml[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const O = getComputedStyle(n).backdropFilter.includes("url(");
    O || (d = "", h()), n.classList.toggle("bends", O), u = c.map((L) => Pa[L]).join(" ");
  }
  function g() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const x = new ResizeObserver(([D]) => {
    const T = D.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), g());
  });
  x.observe(n);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), g();
  }
  R();
  const C = vh(() => {
    k(), c.map((D) => Pa[D]).join(" ") !== u ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), C(), x.disconnect(), S.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const gd = "photos.theme", pd = "dark", Mh = { dark: "#000000", light: "#ffffff" };
function md(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Mh[n]), n;
}
function Ai() {
  return document.documentElement.dataset.theme === "light" ? "light" : pd;
}
function Eh() {
  const n = localStorage.getItem(gd);
  return md(n === "dark" || n === "light" ? n : pd);
}
function Ri(n) {
  return localStorage.setItem(gd, n), md(n);
}
var Th = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ah = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Rh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ei(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(Ut(Ai()));
  const r = /* @__PURE__ */ B(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Rh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Th();
      b(u, d);
    }, c = (u) => {
      var d = Ah();
      b(u, d);
    };
    K(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    ge(s, "title", e(r)), ge(s, "aria-label", e(r));
  }), X("click", s, () => p(a, Ri(e(a) === "dark" ? "light" : "dark"), !0)), b(n, s), jt();
}
qt(["click"]);
var Ph = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), zh = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Mo(n, t) {
  Dt(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = zh();
  let i;
  var c = f(l), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  {
    var w = (x) => {
      var S = ea(), R = Xe(S);
      So(R, r), b(x, S);
    }, k = (x) => {
      var S = Ph(), R = f(S);
      I(() => N(R, a())), b(x, S);
    };
    K(h, (x) => {
      r() ? x(w) : x(k, -1);
    });
  }
  var _ = v(m, 2), g = f(_);
  ei(g, {}), Rn(c, (x) => Pn?.(x)), qs(() => Ir(c, "clientHeight", o)), I(() => i = Ye(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), b(n, l), jt();
}
qt(["click"]);
const Oh = (n) => `lists-${n}`, Ch = "X-Keep", Lh = "X-Stay", fl = 1 / 0, Eo = (n) => n === fl ? "full" : String(n), wd = (n) => n === "full" ? fl : Number(n), Nh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Ih(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Dh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function jh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: fl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Fh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Rs = [768, 1536], _d = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Pi = /* @__PURE__ */ new Set();
function Bh(n = []) {
  for (const t of n) Pi.add(t);
}
const zi = (n, t) => `/${n}/${t}.webp${Pi.has(t) ? "?hidden" : ""}`, Es = (n, t = gn) => t ? `/p/384/${n}` : zi("t", n), uc = (n, t = gn) => t ? `/p/160/${n}` : zi("t", n), ns = (n) => Rs.find((t) => n * _d <= t) ?? Rs[Rs.length - 1], Jo = (n, t = 1 / 0, a = gn) => a ? `/p/${ns(t)}/${n}` : zi(ns(t) === Rs[0] ? "m" : "d", n), bd = Rs[Rs.length - 1], Hh = (n) => n * _d > bd, qh = (n, t = gn) => t ? `/p/full/${n}` : `/x/${n}.avif${Pi.has(n) ? "?hidden" : ""}`;
function Wh(n) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(n))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
const ti = (n, t = {}) => n + Wh(t);
async function la(n, t = {}) {
  const a = await fetch(ti(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Bh(r.hidden), r;
}
async function ha(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function dc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Yt = {
  // --- reads
  photos: (n) => la("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => la("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => la("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => la("/api/triage/counts", { ...dc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => la("/api/triage/files"),
  screen: (n, t = {}) => la("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => la("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => la("/api/triage/page", { ...dc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => la("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ha("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ha("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ha("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ha("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => la("/api/people"),
  faces: (n) => la("/api/people/faces", n),
  name: (n) => ha("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ha("/api/people/in", { photos: n }),
  notIn: (n, t) => ha("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ha("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => la("/api/out", n),
  hide: (n, t) => ha("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ha("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ha("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => la("/api/accounts"),
  accountPhotos: (n) => la("/api/accounts/count", { person: n }),
  account: (n) => ha("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Lh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ha("/api/reveal", { id: n }),
  revealOrigin: (n) => ha("/api/reveal", { origin: n }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const n = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await n.json().catch(() => ({}));
    if (n.status !== 202 && n.status !== 409)
      throw new Error(`/api/triage/rebuild ${n.status}`);
    return t;
  },
  rebuildStatus: () => la("/api/triage/rebuild")
};
function Uh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function yd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const fc = ["B", "KB", "MB", "GB", "TB"];
function ta(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < fc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${fc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Yh = "bdfghjkmnprstvwz", Kh = "aeiou", vc = 5;
function hc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Yh[r % 16] + Kh[Math.floor(r / 16) % 5], a = Array.from(n(vc * 2), t);
  return Array.from({ length: vc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Gh(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Xh = (n, t) => `${n}
Password: ${t}`;
function gc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const pc = 40;
function Vh(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const $a = (n) => n.trim().split(/\s+/).join(" ");
function Jh(n, t, a, r) {
  return r.size ? { action: "name", name: $a(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: $a(n), grp: t.grp };
}
const Zh = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Qh(n) {
  return Zh.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function mc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function ni(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var $h = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), eg = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), tg = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), ng = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function wc(n, t) {
  Dt(t, !0);
  let a = re(t, "account", 3, null), r = re(t, "busy", 3, !1), s = re(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ V(Ut(o?.name ?? "")), i = /* @__PURE__ */ V(Ut(o?.people.filter((Q) => t.people.some((_e) => _e.id === Q)) ?? [])), c = /* @__PURE__ */ V(Ut(o?.unsure ?? !1)), u = /* @__PURE__ */ V(Ut(o ? "" : hc())), d = /* @__PURE__ */ V(
    null
    // how many photographs that is: `{sure, all}`
  );
  const m = /* @__PURE__ */ B(() => e(i).join(",")), h = /* @__PURE__ */ B(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ B(() => $a(e(l)) && e(i).length && !e(h) && (o || e(u))), k = (Q) => `${ft(Q)} ${Q === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Q = e(m);
    if (p(d, null), !Q) return;
    let _e = !0;
    return Yt.accountPhotos(Q).then(
      (ie) => _e && p(d, ie),
      () => {
      }
      // the number is only not shown
    ), () => _e = !1;
  });
  const _ = (Q) => p(
    i,
    e(i).includes(Q) ? e(i).filter((_e) => _e !== Q) : [...e(i), Q],
    !0
  );
  function g(Q) {
    Q.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var x = ng(), S = f(x), R = v(f(S), 2);
  cl(R, !o);
  var C = v(S, 2), D = v(f(C), 2);
  St(D, 21, () => t.people, (Q) => Q.id, (Q, _e) => {
    const ie = /* @__PURE__ */ B(() => e(i).includes(e(_e).id));
    var me = $h();
    let Ve;
    var $e = f(me), Ke = v($e), Ce = f(Ke);
    I(
      (Qe) => {
        ge(me, "aria-pressed", e(ie)), Ve = Ye(me, 1, "svelte-1wjmhws", null, Ve, { on: e(ie) }), N($e, e(_e).name), N(Ce, Qe);
      },
      [
        () => ft(e(c) ? e(_e).all : e(_e).sure)
      ]
    ), X("click", me, () => _(e(_e).id)), b(Q, me);
  });
  var T = v(D, 2), z = f(T), O = v(z, 2), L = f(O), E = v(T, 2), F = f(E);
  {
    var H = (Q) => {
      var _e = fn("Choose one or more people. A photo is shown if any of them is in it.");
      b(Q, _e);
    }, G = (Q) => {
      var _e = eg(), ie = Xe(_e), me = v(ie);
      I(
        (Ve) => {
          N(ie, `They will see ${Ve ?? ""}. `), ge(me, "href", `/?person=${e(m) ?? ""}`);
        },
        [
          () => k(e(c) ? e(d).all : e(d).sure)
        ]
      ), b(Q, _e);
    }, U = (Q) => {
      var _e = fn(" ");
      b(Q, _e);
    };
    K(F, (Q) => {
      e(i).length ? e(d) ? Q(G, 1) : Q(U, -1) : Q(H);
    });
  }
  var oe = v(C, 2), ce = f(oe), $ = f(ce), ee = v(ce, 2), ue = f(ee), W = v(ue, 2), Y = v(oe, 2);
  let ne;
  var Z = f(Y), fe = v(Y, 2);
  {
    var Se = (Q) => {
      var _e = tg(), ie = f(_e);
      I(() => N(ie, s())), b(Q, _e);
    };
    K(fe, (Q) => {
      s() && Q(Se);
    });
  }
  var ve = v(fe, 2), he = f(ve), ye = f(he), We = v(he, 2);
  I(
    (Q) => {
      N(L, `Include matches that are less sure${Q ?? ""} `), N($, o ? "New password" : "Password"), ge(ue, "placeholder", o ? "Unchanged" : ""), ne = Ye(Y, 1, "svelte-1wjmhws", null, ne, { failed: e(h) }), N(Z, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), he.disabled = !e(w) || r(), N(ye, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", x, g), gs(R, () => e(l), (Q) => p(l, Q)), rh(z, () => e(c), (Q) => p(c, Q)), gs(ue, () => e(u), (Q) => p(u, Q)), X("click", W, () => p(u, hc(), !0)), X("click", We, function(...Q) {
    t.oncancel?.apply(this, Q);
  }), b(n, x), jt();
}
qt(["click"]);
var ag = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), rg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), sg = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), og = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), lg = /* @__PURE__ */ M("<button>New account</button>"), ig = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), cg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), ug = /* @__PURE__ */ M('<li class="none svelte-9lrgvc">Only you, so far.</li>'), dg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), fg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function vg(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ V(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ V(!1);
  const c = (E) => `${ft(E)} ${E === 1 ? "photo" : "photos"}`, u = location.origin;
  wn(async () => {
    try {
      p(a, await Yt.accounts());
    } catch (E) {
      p(r, gc(E, 0), !0);
    }
  });
  async function d(E) {
    if (e(s)) return !1;
    p(s, !0), p(r, "");
    try {
      return p(a, await Yt.account(E)), !0;
    } catch (F) {
      return p(r, gc(F, e(a).shortest), !0), !1;
    } finally {
      p(s, !1);
    }
  }
  async function m(E) {
    await d({ action: "save", ...E }) && (p(o, null), p(i, !1), p(l, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function h(E) {
    p(r, ""), p(l, null), p(o, E, !0);
  }
  async function w(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (p(l, null), await d({ action: "remove", id: E.id }));
  }
  async function k() {
    try {
      await navigator.clipboard.writeText(Xh(u, e(l).password)), p(i, !0);
    } catch {
      p(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var _ = fg(), g = Xe(_);
  Mo(g, { title: "Accounts" });
  var x = v(g, 2), S = f(x);
  {
    var R = (E) => {
      var F = ag(), H = f(F);
      I(() => N(H, e(r))), b(E, F);
    };
    K(S, (E) => {
      e(r) && !e(o) && E(R);
    });
  }
  var C = v(S, 2);
  {
    var D = (E) => {
      var F = rg(), H = f(F), G = f(H), U = v(H, 4), oe = v(f(U), 2), ce = f(oe), $ = v(oe, 4), ee = f($), ue = v(U, 2), W = f(ue), Y = f(W), ne = v(W, 2);
      I(() => {
        N(G, `${e(l).name ?? ""} can sign in now`), N(ce, u), N(ee, e(l).password), N(Y, e(i) ? "Copied" : "Copy both");
      }), X("click", W, k), X("click", ne, () => p(l, null)), b(E, F);
    };
    K(C, (E) => {
      e(l) && E(D);
    });
  }
  var T = v(C, 2);
  {
    var z = (E) => {
      var F = ea(), H = Xe(F);
      {
        var G = (U) => {
          var oe = sg();
          b(U, oe);
        };
        K(H, (U) => {
          e(r) || U(G);
        });
      }
      b(E, F);
    }, O = (E) => {
      var F = og();
      b(E, F);
    }, L = (E) => {
      var F = dg(), H = Xe(F), G = v(f(H), 2);
      {
        var U = (ee) => {
          var ue = lg();
          X("click", ue, () => h("new")), b(ee, ue);
        };
        K(G, (ee) => {
          e(o) !== "new" && ee(U);
        });
      }
      var oe = v(H, 4);
      {
        var ce = (ee) => {
          wc(ee, {
            get people() {
              return e(a).people;
            },
            get shortest() {
              return e(a).shortest;
            },
            get busy() {
              return e(s);
            },
            get failed() {
              return e(r);
            },
            onsave: m,
            oncancel: () => p(o, null)
          });
        };
        K(oe, (ee) => {
          e(o) === "new" && ee(ce);
        });
      }
      var $ = v(oe, 2);
      St(
        $,
        21,
        () => e(a).accounts,
        (ee) => ee.id,
        (ee, ue) => {
          var W = cg(), Y = f(W);
          {
            var ne = (fe) => {
              wc(fe, {
                get account() {
                  return e(ue);
                },
                get people() {
                  return e(a).people;
                },
                get shortest() {
                  return e(a).shortest;
                },
                get busy() {
                  return e(s);
                },
                get failed() {
                  return e(r);
                },
                onsave: m,
                oncancel: () => p(o, null)
              });
            }, Z = (fe) => {
              var Se = ig(), ve = f(Se), he = f(ve), ye = f(he), We = v(he, 2), Q = f(We), _e = v(ve, 2), ie = v(_e, 2);
              I(
                (me, Ve) => {
                  N(ye, e(ue).name), N(Q, `${me ?? ""} · ${Ve ?? ""}`), _e.disabled = e(s), ie.disabled = e(s);
                },
                [
                  () => Gh(e(ue).people, e(a).people) || "Nobody who is still named",
                  () => c(e(ue).photos)
                ]
              ), X("click", _e, () => h(e(ue).id)), X("click", ie, () => w(e(ue))), b(fe, Se);
            };
            K(Y, (fe) => {
              e(o) === e(ue).id ? fe(ne) : fe(Z, -1);
            });
          }
          b(ee, W);
        },
        (ee) => {
          var ue = ea(), W = Xe(ue);
          {
            var Y = (ne) => {
              var Z = ug();
              b(ne, Z);
            };
            K(W, (ne) => {
              e(o) !== "new" && ne(Y);
            });
          }
          b(ee, ue);
        }
      ), b(E, F);
    };
    K(T, (E) => {
      e(a) === null ? E(z) : e(a).people.length ? E(L, -1) : E(O, 1);
    });
  }
  b(n, _), jt();
}
qt(["click"]);
const [hg, gg] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function mr(n, t = "long") {
  return (t === "long" ? hg : gg).format(vl(n));
}
const pg = new Intl.DateTimeFormat(void 0, { month: "long" }), Oi = new Intl.DateTimeFormat(void 0, { month: "short" }), mg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), xd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function vl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function wg(n) {
  return n ? { name: Oi.format(vl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function _g(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = vl(n);
  return {
    month: Oi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: xd.format(a)
  };
}
function bg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = vl(n), s = n.slice(0, 4), o = mg.format(r), l = xd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? pg : Oi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Ci = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], kd = "photos.days";
function yg() {
  const n = localStorage.getItem(kd);
  return Ci.some(({ value: t }) => t === n) ? n : "above";
}
function xg(n) {
  return localStorage.setItem(kd, n), n;
}
async function cr(n, t) {
  let a;
  try {
    a = await fetch(`/api/import${n}`, t === void 0 ? {} : {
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
const _c = 2e3, Aa = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (n) => cr("/scan", n === void 0 ? {} : { source: n }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += _c)
      await cr("/choose", { [n]: t.slice(a, a + _c) });
  }
}, ai = (n) => `/api/import/t/${n.s}.webp`, kg = (n) => `/api/import/p/${n.s}.webp`, Sg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Zo = (n) => Sg[n.hint], Sd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", ri = (n) => n ? mr(n) : "No reliable date";
function Mg(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function hl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const si = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, oi = (n, t) => [n && si(n, "photo"), t && si(t, "video")].filter(Boolean).join(" and ");
var Eg = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Tg = /* @__PURE__ */ M("<section><!> <!></section>");
function Li(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = Tg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Eg(), m = f(d);
      I(() => N(m, a())), b(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  So(c, () => t.children), Rn(s, (u) => Pn?.(u)), I(() => o = Ye(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), b(n, s);
}
var Ag = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Rg = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), Pg = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), zg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Og = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Cg = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Lg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Ng = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Ig = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Dg = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function jg(n, t) {
  Dt(t, !0);
  const a = (i) => {
    var c = Ag(), u = f(c);
    I(
      (d) => {
        ge(c, "title", t.batch.source), N(u, d);
      },
      [() => hl(t.batch.source)]
    ), b(i, c);
  }, r = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ B(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      oi(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ta(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && ft(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && ft(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && ft(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && ft(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && ft(e(s))
    ]
  ].filter((i) => i[1]));
  Li(n, {
    middle: !0,
    children: (i, c) => {
      var u = Dg(), d = Xe(u);
      let m;
      var h = v(f(d));
      {
        var w = (O) => {
          var L = Rg();
          b(O, L);
        }, k = (O) => {
          var L = Pg();
          b(O, L);
        };
        K(h, (O) => {
          e(r).complete ? O(w) : O(k, -1);
        });
      }
      var _ = v(d, 2);
      {
        var g = (O) => {
          var L = zg(), E = v(Xe(L), 2), F = v(f(E));
          a(F), b(O, L);
        }, x = (O) => {
          var L = Og(), E = v(Xe(L), 2), F = f(E);
          a(F), b(O, L);
        }, S = (O) => {
          var L = Ng(), E = v(Xe(L), 2), F = f(E), H = v(F);
          a(H);
          var G = v(H), U = v(E, 2), oe = f(U);
          St(oe, 17, () => e(r).problems, (ee) => ee.name + ee.why, (ee, ue) => {
            var W = Cg(), Y = f(W), ne = f(Y), Z = v(Y, 2), fe = f(Z);
            I(() => {
              N(ne, e(ue).name), N(fe, e(ue).why);
            }), b(ee, W);
          });
          var ce = v(oe, 2);
          {
            var $ = (ee) => {
              var ue = Lg(), W = f(ue);
              I((Y) => N(W, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), b(ee, ue);
            };
            K(ce, (ee) => {
              e(r).problem_count > e(r).problems.length && ee($);
            });
          }
          I(
            (ee) => {
              N(F, `${ee ?? ""} in `), N(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => si(e(r).problem_count, "file")]
          ), b(O, L);
        };
        K(_, (O) => {
          e(r).complete ? O(g) : e(r).checked ? O(S, -1) : O(x, 1);
        });
      }
      var R = v(_, 2);
      St(R, 21, () => e(l), ([O, L]) => O, (O, L) => {
        var E = /* @__PURE__ */ B(() => cs(e(L), 2));
        let F = () => e(E)[0], H = () => e(E)[1];
        var G = Ig(), U = f(G), oe = f(U), ce = v(U), $ = f(ce);
        I(() => {
          N(oe, F()), N($, H());
        }), b(O, G);
      });
      var C = v(R, 2), D = f(C), T = v(D, 2), z = f(T);
      I(() => {
        m = Ye(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), N(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", D, function(...O) {
        t.onread?.apply(this, O);
      }), X("click", T, () => {
        t.onread(), location.assign("/");
      }), b(i, u);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
const pa = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
pa && addEventListener("photosback", () => {
  const n = as.pop();
  pa.over(as.length), n?.();
});
function Fg(n) {
  const t = () => n();
  return as.push(t), pa.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), pa.over(as.length));
  };
}
function po(n) {
  if (pa) return Fg(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Bg = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function gl(n) {
  const t = (
    /** @type {HTMLElement} */
    n.target
  ), a = (
    /** @type {HTMLElement} */
    n.currentTarget
  );
  if (t instanceof HTMLInputElement && n.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = $s(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Bg[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = $s(d)[$s(d).indexOf(t) + u];
    else if (d) {
      const m = $s(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], h = m[m.indexOf(s) + u], w = h ? $s(h) : [];
      i = w.find((k) => k.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function $s(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Qo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function js(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Hg = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), qg = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ni(n, t) {
  Dt(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  zt(() => {
    p(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), p(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), wn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), wn(() => po(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = qg();
  Ot("pointerdown", mn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", mn, () => r()()), Ot("blur", mn, () => r()()), Ot("keydown", mn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, m) => {
    var h = Hg(), w = f(h), k = f(w);
    I(() => N(k, e(m).label)), X("click", h, () => i(e(m))), b(d, h);
  }), Yn(c, (d) => p(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), I(() => u = Vt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    gl?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => Qo, () => ({ duration: 140 })), ka(2, c, () => Qo, () => ({ duration: 90 })), b(n, c), jt();
}
qt(["keydown", "contextmenu", "click"]);
var Wg = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Ug = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Tl(n, t) {
  Dt(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Ug(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  So(u, () => t.children);
  var d = v(u, 2), m = f(d);
  {
    var h = (g) => {
      var x = Wg(), S = f(x);
      I(() => N(S, a())), X("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), b(g, x);
    };
    K(m, (g) => {
      a() && g(h);
    });
  }
  var w = v(m, 2);
  let k;
  var _ = f(w);
  Rn(o, (g) => Pn?.(g)), Yn(o, (g) => p(s, g), () => e(s)), I(() => {
    ge(o, "aria-label", t.title), N(c, t.title), k = Ye(w, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), N(_, t.yes);
  }), Ot("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), X("click", o, (g) => g.target === e(s) && t.onno()), X("keydown", o, (g) => g.stopPropagation()), X("click", w, function(...g) {
    t.onyes?.apply(this, g);
  }), b(n, o), jt();
}
qt(["click", "keydown"]);
const Zr = 236, Yg = 300, Ts = 6, Bo = 8, li = 12, Kg = 42, bc = 58, Md = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Ed(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Sd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Gg(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = yc(a, s, r, t)), s = [];
  }, l = Ed(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: bc, indices: u }), r += bc;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([m], t) < Zr * 0.8) {
        o();
        const k = [[]];
        for (const g of d.items)
          Qr([{ unit: d, items: k.at(-1) }], t) <= Zr && k.push([]), k.at(-1).push(g);
        const _ = Qr([{ unit: d, items: k[0] }], t);
        k.forEach((g, x) => {
          const S = x === k.length - 1;
          r = yc(a, [{ unit: d, items: g, first: !x, last: S }], r, t, _);
        });
        continue;
      }
      const h = Qr(s, t), w = Qr([...s, m], t);
      s.length && w < Zr && Zr / w > h / Zr && o(), s.push(m), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ps = (n) => n.unit.items.length > 1;
function Td(n, t) {
  return Ps(n) || Ps(t) ? li : Ts;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ts * (s.items.length - 1) + (Ps(s) ? Bo * 2 : 0), o && (a -= Td(n[o - 1], s));
    for (const l of s.items) r += Md(l);
  }), r ? a / r : 1 / 0;
}
function yc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Yg ? o : Zr, i = Math.round(l), c = t.some(Ps), { first: u, last: d } = t[0], m = c && u ? Kg : 0, h = d ? Bo : Ts;
  c && n.at(-1)?.panels?.length === 0 && (a += li - Ts);
  const w = [], k = [];
  let _ = 0;
  t.forEach((x, S) => {
    S && (_ += Td(t[S - 1], x));
    const R = Math.round(_);
    if (Ps(x) && (_ += Bo), x.items.forEach((C, D) => {
      D && (_ += Ts);
      const T = Math.round(_);
      _ += Md(C) * l, w.push({ index: C.index, twin: C.twin, x: T, y: m, w: Math.round(_) - T, h: i });
    }), Ps(x)) {
      _ += Bo;
      const { g: C, size: D } = x.unit, T = s ? r : Math.round(_) - R;
      k.push({ g: C, size: D, x: R, w: T, h: m + i + h, label: u, last: d });
    }
  });
  const g = m + i + (c ? h : 0);
  return n.push({ top: a, height: g, tiles: w, panels: k }), a + g + (c ? d ? li : 0 : Ts);
}
function Xg(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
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
function Vg(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Al(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Ho = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Ad(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Jg = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function xc(n, t, a, r = Ad(t)) {
  const s = t.filter((l) => Ho[n].has(l, r, a)), o = Ed(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Zg(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ii(n) {
  try {
    const t = Uint8Array.from(atob(n), (H) => H.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, h = Math.max(3, m ? c ? 5 : 7 : r & 7), w = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, _ = 0;
    const g = (H, G, U) => {
      const oe = [];
      for (let ce = 0; ce < G; ce++)
        for (let $ = ce ? 0 : 1; $ * G < H * (G - ce); $++) {
          const ee = t[k + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          oe.push((ee / 7.5 - 1) * U);
        }
      return oe;
    }, x = g(h, w, i), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), C = h / w, D = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), T = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), z = document.createElement("canvas");
    z.width = D, z.height = T;
    const O = z.getContext("2d", { willReadFrequently: !0 }), L = O.createImageData(D, T), E = [], F = [];
    for (let H = 0, G = 0; H < T; H++)
      for (let U = 0; U < D; U++, G += 4) {
        let oe = s, ce = o, $ = l;
        for (let Y = 0; Y < h; Y++) E[Y] = Math.cos(Math.PI / D * (U + 0.5) * Y);
        for (let Y = 0; Y < w; Y++) F[Y] = Math.cos(Math.PI / T * (H + 0.5) * Y);
        for (let Y = 0, ne = 0; Y < w; Y++)
          for (let Z = Y ? 0 : 1; Z * w < h * (w - Y); Z++, ne++)
            oe += x[ne] * E[Z] * F[Y] * 2;
        for (let Y = 0, ne = 0; Y < 3; Y++)
          for (let Z = Y ? 0 : 1; Z < 3 - Y; Z++, ne++) {
            const fe = E[Z] * F[Y] * 2;
            ce += S[ne] * fe, $ += R[ne] * fe;
          }
        const ee = oe - 2 / 3 * ce, ue = (3 * oe - ee + $) / 2, W = ue - $;
        L.data[G] = Math.max(0, Math.min(255, Math.round(255 * ue))), L.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), L.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), L.data[G + 3] = 255;
      }
    return O.putImageData(L, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Qg = /* @__PURE__ */ M("<span> </span>"), $g = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), ep = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function tp(n, t) {
  Dt(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    Zo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = ep();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  St(c, 20, () => e(a), (w) => w, (w, k) => {
    var _ = Qg();
    let g;
    var x = f(_);
    I(
      (S) => {
        g = Ye(_, 1, "svelte-1q5l86f", null, g, S), N(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Zo(t.shot) })
      ]
    ), b(w, _);
  });
  var u = v(c, 2), d = f(u);
  {
    var m = (w) => {
      var k = fn("Discard");
      b(w, k);
    }, h = (w) => {
      var k = $g(), _ = Xe(k), g = f(_);
      I(() => N(g, t.shot.old ? "Turned down before" : "Discarded")), b(w, k);
    };
    K(d, (w) => {
      t.kept ? w(m) : w(h, -1);
    });
  }
  I(
    (w, k) => {
      s = Ye(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ge(r, "data-shot", t.shot.s), ge(r, "data-at", t.box.index), o = Vt(r, "", o, w), ge(l, "aria-label", t.shot.files[0]), ge(i, "src", k), ge(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ii(t.shot.th)})` : null
      }),
      () => ai(t.shot)
    ]
  ), X("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), X("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), X("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), b(n, r), jt();
}
qt(["contextmenu", "click"]);
var np = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), ap = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), rp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), sp = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), op = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), lp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), ip = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), cp = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), up = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function dp(n, t) {
  Dt(t, !0);
  const a = 15, r = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => e(r).twin ?? t.group.find((ie) => ie.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const ie = t.members.findIndex((Ke) => Ke.g === e(r).g), me = t.members.filter((Ke) => Ke.g === e(r).g).length, Ve = me > a ? t.index : ie + Math.floor((me - 1) / 2), $e = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice($e, $e + a).map((Ke, Ce) => ({ item: Ke, at: $e + Ce }));
  }), l = /* @__PURE__ */ B(() => t.members.map((ie, me) => ({ item: ie, at: me })).filter(({ item: ie, at: me }) => Math.abs(me - t.index) < 2 || ie.g === e(r).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(ie) {
    if (!ie.w || !ie.h) return { w: e(i), h: e(c) };
    const me = Math.min(e(i) / ie.w, e(c) / ie.h);
    return { w: Math.round(ie.w * me), h: Math.round(ie.h * me) };
  }
  let d = /* @__PURE__ */ V(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ V(null);
  zt(() => {
    t.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = up(), w = f(h), k = f(w), _ = f(k), g = v(k, 2), x = f(g), S = v(g, 2);
  {
    var R = (ie) => {
      var me = np(), Ve = f(me);
      I(($e) => N(Ve, $e), [() => Zo(e(r))]), b(ie, me);
    }, C = /* @__PURE__ */ B(() => Zo(e(r)));
    K(S, (ie) => {
      e(C) && ie(R);
    });
  }
  var D = v(S, 4), T = f(D), z = v(D, 2);
  Rn(z, (ie) => Pn?.(ie));
  var O = v(w, 2), L = f(O);
  Rn(L, (ie) => Pn?.(ie));
  var E = v(L, 2);
  let F;
  var H = f(E);
  St(H, 21, () => e(l), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    const Ke = /* @__PURE__ */ B(() => u(Ve()));
    var Ce = ap();
    let Qe, Ee;
    I(
      (Je, ot) => {
        ge(Ce, "src", Je), Qe = Ye(Ce, 1, "svelte-nogjv9", null, Qe, { now: $e() === t.index }), Ee = Vt(Ce, "", Ee, ot);
      },
      [
        () => kg(Ve()),
        () => ({
          width: `${e(Ke).w ?? ""}px`,
          height: `${e(Ke).h ?? ""}px`,
          "background-image": `url(${ai(Ve()) ?? ""})`
        })
      ]
    ), b(ie, Ce);
  });
  var G = v(H, 2);
  {
    var U = (ie) => {
      var me = rp();
      b(ie, me);
    };
    K(G, (ie) => {
      e(s) && ie(U);
    });
  }
  var oe = v(E, 2);
  {
    var ce = (ie) => {
      const me = /* @__PURE__ */ B(() => u(e(s)));
      var Ve = sp(), $e = f(Ve), Ke = f($e);
      let Ce;
      var Qe = v($e, 2), Ee = f(Qe);
      I(
        (Je) => {
          ge(Ke, "src", `/d/${e(s).s ?? ""}.webp?now`), Ce = Vt(Ke, "", Ce, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), N(Ee, `Already in your library${Je ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ri(e(s).t.slice(0, 10))}` : ""
        ]
      ), b(ie, Ve);
    };
    K(oe, (ie) => {
      e(s) && ie(ce);
    });
  }
  var $ = v(oe, 2);
  Rn($, (ie) => Pn?.(ie));
  var ee = v(O, 2), ue = f(ee);
  St(ue, 21, () => e(o), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    var Ke = op();
    let Ce;
    var Qe = f(Ke);
    I(
      (Ee) => {
        Ce = Ye(Ke, 1, "small svelte-nogjv9", null, Ce, {
          now: $e() === t.index,
          out: !t.kept[Ve().s],
          linked: $e() > 0 && t.members[$e() - 1].g === Ve().g
        }), ge(Ke, "aria-label", Ve().files[0]), ge(Qe, "src", Ee);
      },
      [() => ai(Ve())]
    ), X("click", Ke, () => t.ongo($e() - t.index)), b(ie, Ke);
  }), Yn(ue, (ie) => p(m, ie), () => e(m));
  var W = v(ue, 2), Y = f(W);
  {
    var ne = (ie) => {
      var me = ip(), Ve = f(me);
      {
        var $e = (Ce) => {
          var Qe = lp(), Ee = v(Xe(Qe));
          I(() => N(Ee, ` of ${t.group.length ?? ""}`)), b(Ce, Qe);
        }, Ke = (Ce) => {
          var Qe = fn();
          I((Ee) => N(Qe, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), b(Ce, Qe);
        };
        K(Ve, (Ce) => {
          t.best ? Ce($e) : Ce(Ke, -1);
        });
      }
      b(ie, me);
    };
    K(Y, (ie) => {
      t.group.length > 1 && ie(ne);
    });
  }
  var Z = v(Y, 2);
  let fe;
  var Se = f(Z), ve = v(Z, 2), he = f(ve), ye = v(he), We = f(ye), Q = v(ve, 2);
  {
    var _e = (ie) => {
      var me = cp();
      X("click", me, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), b(ie, me);
    };
    K(Q, (ie) => {
      t.group.length > 1 && ie(_e);
    });
  }
  Rn(W, (ie) => Pn?.(ie)), Yn(h, (ie) => p(d, ie), () => e(d)), I(
    (ie, me, Ve, $e) => {
      ge(h, "aria-label", e(r).files[0]), N(_, ie), N(x, `${me ?? ""}${Ve ?? ""} · ${$e ?? ""}`), N(T, `${t.index + 1} of ${t.members.length ?? ""}`), L.disabled = t.index === 0, F = Ye(E, 1, "svelte-nogjv9", null, F, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, fe = Ye(Z, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[e(r).s] }), N(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), N(he, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), N(We, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ri(Sd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ta(e(r).bytes)
    ]
  ), Ot("cancel", h, (ie) => {
    ie.preventDefault(), t.onclose();
  }), Ot("wheel", h, (ie) => ie.preventDefault()), X("click", z, function(...ie) {
    t.onclose?.apply(this, ie);
  }), X("click", L, () => t.ongo(-1)), Ir(H, "clientWidth", (ie) => p(i, ie)), Ir(H, "clientHeight", (ie) => p(c, ie)), X("click", $, () => t.ongo(1)), X("click", ve, function(...ie) {
    t.onflip?.apply(this, ie);
  }), b(n, h), jt();
}
qt(["click"]);
var fp = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), vp = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), hp = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), gp = /* @__PURE__ */ M("<div><!></div>"), pp = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), mp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), wp = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), _p = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), bp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), yp = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), kc = /* @__PURE__ */ M("<li> </li>"), xp = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), kp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Sp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Mp = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ep = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Tp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ap(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Ut({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), h = !1, w = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ V([]), g = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ V(0), S = /* @__PURE__ */ V(0), R = /* @__PURE__ */ V(800), C = /* @__PURE__ */ V(56);
  const D = /* @__PURE__ */ B(() => Ad(e(s))), T = /* @__PURE__ */ B(() => new Set([...e(D).values()].filter((le) => le.length > 1).map((le) => Al(le).s))), z = /* @__PURE__ */ B(() => Gg(e(u), e(x))), O = /* @__PURE__ */ B(() => e(z).rows.filter((le) => le.top + le.height > e(S) - r && le.top < e(S) + e(R) + r)), L = /* @__PURE__ */ B(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const te of e(s))
      e(o)[te.s] ? (le.keeping += 1, le.bytes += te.bytes, te.k === "video" && (le.videos += 1)) : te.old || (le.discarding += 1);
    return le;
  }), E = /* @__PURE__ */ B(() => oi(e(L).keeping - e(L).videos, e(L).videos)), F = /* @__PURE__ */ B(() => Object.keys(Ho).map((le) => [
    le,
    e(s).reduce((te, Ae) => te + (Ho[le].has(Ae, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function H() {
    try {
      p(s, Jg((await Aa.shots()).shots)), p(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? p(u, xc(e(c), e(s), e(o))) : await ce(U.view ?? e(c)), p(l, !0);
    } catch (le) {
      p(i, le.message, !0);
    }
  }
  const G = "photos.import.places";
  let U = {};
  const oe = () => {
    e(l) && (U = {
      ...U,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(U)));
  };
  wn(() => {
    const le = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    le.of === t.batch.created_at && (U = le), H();
  });
  async function ce(le) {
    oe();
    const te = le === e(c) && e(l) ? 0 : U[le] ?? 0;
    p(c, le, !0), p(u, xc(le, e(s), e(o), e(D))), p(d, 0), p(m, h = !1, !0), await Nr(), scrollTo(0, te);
  }
  let $ = Promise.resolve();
  function ee(le) {
    for (const [te, Ae] of le) e(o)[te] = Ae;
    $ = $.then(async () => {
      try {
        for (const te of [!0, !1]) {
          const Ae = le.filter((De) => De[1] === te).map((De) => De[0]);
          Ae.length && await Aa.choose(te ? "keep" : "discard", Ae);
        }
        p(i, "");
      } catch (te) {
        await H(), p(i, `That was not saved. ${te.message}`);
      }
    });
  }
  function ue(le) {
    const te = le.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return te.length ? (p(_, [
      ...e(_),
      te.map(([Ae, De]) => [Ae, !De])
    ]), ee(te), !0) : !1;
  }
  function W() {
    const le = e(_).at(-1);
    if (!le) return;
    p(_, e(_).slice(0, -1)), ee(le);
    const te = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    te >= 0 && Se(te);
  }
  const Y = (le, te) => ue(e(D).get(le).map((Ae) => [Ae, te]));
  function ne(le) {
    const te = Al(e(D).get(le));
    ue(e(D).get(le).map((Ae) => [Ae, Ae === te])), e(w) && e(u).includes(te) && Se(e(u).indexOf(te));
  }
  function Z(le) {
    p(d, le, !0), h = p(w, !0);
  }
  function fe(le) {
    const te = [
      { label: "Open", run: () => Z(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => ue([[le, !e(o)[le.s]]])
      }
    ];
    return e(D).get(le.g).length < 2 ? te : [
      ...te,
      {
        label: "Keep only the best alike",
        run: () => ne(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function Se(le) {
    p(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), p(m, h = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const te = ve(e(d));
    if (!te) return;
    const Ae = e(C) + 30;
    te.top < scrollY ? scrollTo({ top: te.top - 12 }) : te.top + te.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: te.top + te.height + Ae - innerHeight + 90 });
  }
  const ve = (le) => e(z).rows.find((te) => te.tiles?.some((Ae) => Ae.index === le));
  function he() {
    const le = ve(e(d)), te = le && le.top + e(C) + 30 - scrollY;
    return h && le && te + le.height > e(C) && te < innerHeight;
  }
  function ye(le) {
    if (!le.movementX && !le.movementY) return;
    const te = le.target.closest("[data-shot]");
    te && (p(d, Number(te.dataset.at), !0), h = !0, p(m, !1));
  }
  function We(le) {
    if (e(k) || e(g) || !e(u).length || le.altKey || le.metaKey) return;
    const te = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (te !== "z") return;
      W();
    } else if (te === "Escape") p(w, !1);
    else if (te === "?") p(k, "keys");
    else if (te === "u") W();
    else {
      if ((te === "Enter" || te === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Q.has(te)) {
        if (!e(w) && !he()) Se(ie());
        else if (e(w) && (te === "ArrowUp" || te === "ArrowDown"))
          Se(Vg(e(u), e(d), te === "ArrowDown" ? 1 : -1));
        else if (te.startsWith("Arrow")) Se(Xg(e(z).rows, e(d), te));
        else if (te === "Enter" || te === " ")
          p(w, !e(w)), p(m, !0);
        else if (te === "a") Y(Ae.g, !0);
        else if (te === "b") ne(Ae.g);
        else if (te === "k") ue([[Ae, !0]]);
        else if ((te === "x" || te === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (te === "x" || te === "Delete") {
          const De = e(o)[Ae.s];
          ue([[Ae, !De]]), De && e(w) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && te.length === 1 && p(m, h, !0), le.preventDefault();
  }
  const Q = /* @__PURE__ */ new Set([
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
  function _e(le) {
    const te = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return oi(le.length - te, te);
  }
  function ie() {
    return e(z).rows.find((te) => te.tiles?.some((Ae) => Ae.index !== void 0) && te.top >= scrollY)?.tiles.find((te) => te.index !== void 0).index ?? 0;
  }
  function me(le) {
    const te = e(D).get(le.g), Ae = te.filter((ct) => e(o)[ct.s]), De = le.size < te.length ? `${le.size} of ${te.length} alike` : `${te.length} alike`;
    return {
      several: te.length > 1,
      says: te.length > 1 ? De : "Like one you have",
      twin: te.length > 1 && te.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < te.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Al(te),
      all: Ae.length === te.length,
      none: !Ae.length
    };
  }
  var Ve = Tp();
  Ot("keydown", mn, We), Ot("pagehide", mn, oe);
  var $e = Xe(Ve);
  Mo($e, {
    wide: !0,
    get height() {
      return e(C);
    },
    set height(le) {
      p(C, le, !0);
    },
    children: (le, te) => {
      var Ae = ea(), De = Xe(Ae);
      St(De, 17, () => e(F), ([ct, xt]) => ct, (ct, xt) => {
        var He = /* @__PURE__ */ B(() => cs(e(xt), 2));
        let Le = () => e(He)[0], ut = () => e(He)[1];
        var mt = ea(), Mt = Xe(mt);
        {
          var vt = (J) => {
            var xe = fp();
            let Be;
            var et = f(xe), wt = v(et), _t = f(wt);
            I(
              (lt) => {
                Be = Ye(xe, 1, "menu", null, Be, { on: e(c) === Le() }), ge(xe, "aria-pressed", e(c) === Le()), N(et, `${Ho[Le()].label ?? ""} `), N(_t, lt);
              },
              [() => ft(ut())]
            ), X("click", xe, () => ce(Le())), b(J, xe);
          };
          K(Mt, (J) => {
            (ut() || Le() === "all" || Le() === e(c)) && J(vt);
          });
        }
        b(ct, mt);
      }), b(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var Ke = v($e, 2);
  let Ce;
  var Qe = f(Ke);
  let Ee;
  St(Qe, 21, () => e(O), (le) => le.top, (le, te) => {
    var Ae = ea(), De = Xe(Ae);
    {
      var ct = (He) => {
        var Le = mp();
        let ut;
        var mt = f(Le);
        St(mt, 17, () => e(te).panels, (vt) => vt.x, (vt, J) => {
          var xe = gp();
          let Be, et;
          var wt = f(xe);
          {
            var _t = (lt) => {
              const Tt = /* @__PURE__ */ B(() => me(e(J)));
              var Ne = hp(), gt = Xe(Ne), Nt = f(gt), Pt = f(Nt), kt = v(Nt, 2);
              {
                var ke = (Pe) => {
                  var rt = fn();
                  I((it) => N(rt, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), b(Pe, rt);
                };
                K(kt, (Pe) => {
                  e(J).w > 480 && Pe(ke);
                });
              }
              var Oe = v(gt, 2);
              {
                var Ge = (Pe) => {
                  var rt = vp(), it = Xe(rt), tt = v(it, 2), bt = v(tt, 2);
                  I(() => {
                    it.disabled = e(Tt).best, tt.disabled = e(Tt).all, bt.disabled = e(Tt).none;
                  }), X("click", it, () => ne(e(J).g)), X("click", tt, () => Y(e(J).g, !0)), X("click", bt, () => Y(e(J).g, !1)), b(Pe, rt);
                };
                K(Oe, (Pe) => {
                  e(Tt).several && Pe(Ge);
                });
              }
              I(() => N(Pt, e(Tt).says)), b(lt, Ne);
            };
            K(wt, (lt) => {
              e(J).label && lt(_t);
            });
          }
          I(() => {
            Be = Ye(xe, 1, "panel svelte-1bn1j5r", null, Be, { first: e(J).label, last: e(J).last }), et = Vt(xe, "", et, {
              left: `${e(J).x ?? ""}px`,
              width: `${e(J).w ?? ""}px`,
              height: `${e(J).h ?? ""}px`
            });
          }), b(vt, xe);
        });
        var Mt = v(mt, 2);
        St(Mt, 17, () => e(te).tiles, (vt) => vt.twin ? `twin ${vt.x}` : e(u)[vt.index].s, (vt, J) => {
          var xe = ea(), Be = Xe(xe);
          {
            var et = (_t) => {
              var lt = pp();
              let Tt;
              var Ne = f(lt);
              I(() => {
                Tt = Vt(lt, "", Tt, {
                  left: `${e(J).x ?? ""}px`,
                  top: `${e(J).y ?? ""}px`,
                  width: `${e(J).w ?? ""}px`,
                  height: `${e(J).h ?? ""}px`
                }), ge(Ne, "src", `/t/${e(J).twin.s ?? ""}.webp?now`);
              }), b(_t, lt);
            }, wt = (_t) => {
              const lt = /* @__PURE__ */ B(() => e(u)[e(J).index]);
              {
                let Tt = /* @__PURE__ */ B(() => e(T).has(e(lt).s)), Ne = /* @__PURE__ */ B(() => e(m) && e(d) === e(J).index);
                tp(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(J);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(Tt);
                  },
                  get focused() {
                    return e(Ne);
                  },
                  onopen: () => Z(e(J).index),
                  onflip: () => ue([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), p(d, e(J).index, !0), p(g, { x: gt.clientX, y: gt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            K(Be, (_t) => {
              e(J).twin ? _t(et) : _t(wt, -1);
            });
          }
          b(vt, xe);
        }), I(() => ut = Vt(Le, "", ut, {
          top: `${e(te).top ?? ""}px`,
          height: `${e(te).height ?? ""}px`
        })), b(He, Le);
      }, xt = (He) => {
        var Le = wp();
        let ut;
        var mt = f(Le), Mt = v(mt), vt = f(Mt);
        I(
          (J, xe) => {
            ut = Vt(Le, "", ut, { top: `${e(te).top ?? ""}px` }), N(mt, `${J ?? ""} `), N(vt, xe);
          },
          [
            () => ri(e(te).day),
            () => _e(e(te).indices)
          ]
        ), b(He, Le);
      };
      K(De, (He) => {
        e(te).tiles ? He(ct) : He(xt, -1);
      });
    }
    b(le, Ae);
  });
  var Je = v(Qe, 2);
  {
    var ot = (le) => {
      var te = _p(), Ae = f(te);
      I(() => N(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), b(le, te);
    };
    K(Je, (le) => {
      e(l) && !e(u).length && le(ot);
    });
  }
  var yt = v(Ke, 2);
  {
    var Ie = (le) => {
      var te = yp(), Ae = f(te);
      {
        var De = (_t) => {
          var lt = bp(), Tt = f(lt);
          I(() => N(Tt, e(i) || a())), b(_t, lt);
        };
        K(Ae, (_t) => {
          (e(i) || a()) && _t(De);
        });
      }
      var ct = v(Ae, 2), xt = f(ct);
      let He;
      var Le = v(f(xt)), ut = f(Le), mt = v(Le, 4);
      let Mt;
      var vt = f(mt), J = v(xt, 2), xe = v(J, 2), Be = v(xe, 2), et = v(Be, 2), wt = f(et);
      Rn(ct, (_t) => Pn?.(_t)), I(
        (_t, lt, Tt) => {
          He = Vt(xt, "", He, _t), N(ut, lt), Mt = Ye(mt, 1, "svelte-1bn1j5r", null, Mt, { some: e(L).discarding }), N(vt, Tt), Be.disabled = !e(_).length, et.disabled = !e(l), N(wt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(L).keeping),
          () => ft(e(L).discarding)
        ]
      ), X("click", J, () => p(k, "cancel")), X("click", xe, () => p(k, "keys")), X("click", Be, W), X("click", et, () => p(k, "add")), b(le, te);
    };
    K(yt, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var Ze = v(yt, 2);
  {
    var pe = (le) => {
      {
        let te = /* @__PURE__ */ B(() => fe(e(g).shot));
        Ni(le, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(te);
          },
          onclose: () => p(g, null)
        });
      }
    };
    K(Ze, (le) => {
      e(g) && le(pe);
    });
  }
  var be = v(Ze, 2);
  {
    var Te = (le) => {
      const te = /* @__PURE__ */ B(() => e(D).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ B(() => e(T).has(e(u)[e(d)].s));
        dp(le, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Ae);
          },
          get group() {
            return e(te);
          },
          ongo: (De) => Se(e(d) + De),
          onflip: () => ue([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ne(e(u)[e(d)].g),
          onclose: () => p(w, !1)
        });
      }
    };
    K(be, (le) => {
      e(w) && e(u)[e(d)] && le(Te);
    });
  }
  var je = v(be, 2);
  {
    var at = (le) => {
      {
        let te = /* @__PURE__ */ B(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ B(() => e(E) ? `Add ${e(E)}` : "Finish");
        Tl(le, {
          get title() {
            return e(te);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => p(k, ""),
          onyes: async () => {
            p(k, ""), await $, t.onadd();
          },
          children: (De, ct) => {
            var xt = xp(), He = f(xt);
            {
              var Le = (xe) => {
                var Be = kc(), et = f(Be);
                I((wt) => N(et, `${wt ?? ""} will be copied into the library.`), [() => ta(e(L).bytes)]), b(xe, Be);
              };
              K(He, (xe) => {
                e(E) && xe(Le);
              });
            }
            var ut = v(He, 2);
            {
              var mt = (xe) => {
                var Be = kc(), et = f(Be);
                I((wt) => N(et, `The ${wt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(L).discarding)]), b(xe, Be);
              };
              K(ut, (xe) => {
                e(L).discarding && xe(mt);
              });
            }
            var Mt = v(ut, 2), vt = v(f(Mt)), J = f(vt);
            I(
              (xe) => {
                ge(vt, "title", t.batch.source), N(J, xe);
              },
              [() => hl(t.batch.source)]
            ), b(De, xt);
          },
          $$slots: { default: !0 }
        });
      }
    }, pt = (le) => {
      Tl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => p(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (te, Ae) => {
          var De = kp();
          b(te, De);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (le) => {
      Tl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => p(k, ""),
        onyes: () => p(k, ""),
        children: (te, Ae) => {
          var De = Ep(), ct = Xe(De);
          St(
            ct,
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
            ([xt, He]) => xt,
            (xt, He) => {
              var Le = /* @__PURE__ */ B(() => cs(He, 2));
              let ut = () => e(Le)[0], mt = () => e(Le)[1];
              var Mt = Mp(), vt = Xe(Mt);
              St(vt, 20, () => ut().split(" "), (Be) => Be, (Be, et) => {
                var wt = Sp(), _t = f(wt);
                I(() => N(_t, et)), b(Be, wt);
              });
              var J = v(vt, 2), xe = f(J);
              I(() => N(xe, mt())), b(xt, Mt);
            }
          ), b(te, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(je, (le) => {
      e(k) === "add" ? le(at) : e(k) === "cancel" ? le(pt, 1) : e(k) === "keys" && le(Rt, 2);
    });
  }
  I(() => {
    Ce = Vt(Ke, "", Ce, { "padding-top": `${e(C) + 30}px` }), Ee = Vt(Qe, "", Ee, { height: `${e(z).height ?? ""}px` });
  }), oh("y", () => e(S), (le) => p(S, le, !0)), hd("innerHeight", (le) => p(R, le, !0)), X("pointermove", Qe, ye), Ir(Qe, "clientWidth", (le) => p(x, le)), b(n, Ve), jt();
}
qt(["click", "pointermove"]);
var Rp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Pp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), zp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Op = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Cp(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    p(s, (await Aa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    p(o, !0), p(i, "");
    try {
      const h = (await Aa.pick()).path;
      h && (p(r, h, !0), await Nr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      p(i, h.message, !0);
    } finally {
      p(o, !1);
    }
  }
  async function m(h) {
    p(l, h, !0), p(i, ""), await t.onscan(h), p(l, "");
  }
  Li(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var k = Op(), _ = v(Xe(k), 2);
      St(
        _,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, F) => {
          var H = Rp(), G = v(f(H), 2), U = f(G), oe = f(U), ce = v(U, 2), $ = f(ce), ee = v(G, 2), ue = f(ee);
          I(
            (W, Y) => {
              H.disabled = !!e(l), ge(H, "title", e(F).path), N(oe, e(F).label || "Card"), N($, `${W ?? ""} · ${Y ?? ""} on it`), N(ue, e(l) === e(F).path ? "Starting…" : "Find new photos");
            },
            [
              () => hl(e(F).path, 40),
              () => ta(e(F).used)
            ]
          ), X("click", H, () => m(e(F).path)), b(E, H);
        },
        (E) => {
          var F = Pp(), H = f(F);
          I(() => N(H, e(s) ? "Put a card in and it will show up here." : "")), b(E, F);
        }
      );
      var g = v(_, 2), x = v(f(g), 2), S = f(x);
      cl(S, !0);
      var R = v(S, 2), C = f(R), D = v(R, 2);
      let T;
      var z = f(D);
      Yn(D, (E) => p(c, E), () => e(c));
      var O = v(g, 2);
      {
        var L = (E) => {
          var F = zp(), H = f(F);
          I(() => N(H, e(i) || a())), b(E, F);
        };
        K(O, (E) => {
          (e(i) || a()) && E(L);
        });
      }
      I(
        (E, F) => {
          ge(S, "title", e(r)), R.disabled = e(o), N(C, e(o) ? "Choosing…" : "Choose…"), T = Ye(D, 1, "menu", null, T, E), D.disabled = F, N(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", g, (E) => {
        E.preventDefault(), m(e(r));
      }), gs(S, () => e(r), (E) => p(r, E)), X("click", R, d), b(h, k);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
var Lp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Np = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ip = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Dp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), jp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Fp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Bp = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Hp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), qp = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Wp = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Up(n, t) {
  Dt(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ B(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ B(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? ta(k) : ft(k), d = /* @__PURE__ */ B(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ B(() => e(d) > 0.05 ? Mg(e(l).left) : ""), h = /* @__PURE__ */ B(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), w = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Li(n, {
      get title() {
        return e(k);
      },
      children: (_, g) => {
        var x = Wp(), S = Xe(x), R = f(S), C = v(S, 2);
        {
          var D = (T) => {
            var z = qp(), O = Xe(z);
            go(O, () => e(i), (W) => {
              var Y = Lp();
              let ne;
              var Z = f(Y);
              let fe;
              I(
                (Se) => {
                  ne = Ye(Y, 1, "track svelte-1p70u5a", null, ne, { unknown: t.running && !e(d) }), ge(Y, "aria-label", a[e(o)[e(i)]]), ge(Y, "aria-valuenow", Se), fe = Vt(Z, "", fe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), b(W, Y);
            });
            var L = v(O, 2), E = f(L), F = f(E), H = v(E, 2), G = f(H), U = v(L, 2);
            St(U, 22, () => e(o), (W) => W, (W, Y, ne) => {
              var Z = Ip();
              let fe;
              var Se = f(Z), ve = f(Se);
              {
                var he = (We) => {
                  var Q = Np();
                  b(We, Q);
                };
                K(ve, (We) => {
                  e(ne) < e(i) && We(he);
                });
              }
              var ye = v(Se);
              I(() => {
                ge(Z, "aria-current", e(ne) === e(i) ? "step" : void 0), fe = Ye(Z, 1, "svelte-1p70u5a", null, fe, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !t.running
                }), N(ye, ` ${a[Y] ?? ""}`);
              }), b(W, Z);
            });
            var oe = v(U, 2);
            {
              var ce = (W) => {
                var Y = jp(), ne = f(Y), Z = f(ne), fe = f(Z), Se = v(Z), ve = f(Se), he = v(ne, 2);
                St(he, 17, () => e(h), ([ye, We]) => ye, (ye, We) => {
                  var Q = /* @__PURE__ */ B(() => cs(e(We), 2));
                  let _e = () => e(Q)[0], ie = () => e(Q)[1];
                  var me = Dp(), Ve = f(me), $e = f(Ve), Ke = v(Ve), Ce = f(Ke);
                  I(
                    (Qe) => {
                      Ye(me, 1, dl(_e()), "svelte-1p70u5a"), N($e, Qe), N(Ce, ie());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[_e()] ?? 0) : "–"
                    ]
                  ), b(ye, me);
                }), I(
                  (ye, We) => {
                    N(fe, ye), N(ve, `found${We ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ta(t.batch.bytes)}` : ""
                  ]
                ), b(W, Y);
              };
              K(oe, (W) => {
                e(s) || W(ce);
              });
            }
            var $ = v(oe, 2);
            {
              var ee = (W) => {
                var Y = Fp(), ne = v(f(Y), 2);
                X("click", ne, function(...Z) {
                  t.onstop?.apply(this, Z);
                }), b(W, Y);
              }, ue = (W) => {
                var Y = Hp(), ne = f(Y);
                let Z;
                var fe = f(ne), Se = v(ne, 2);
                {
                  var ve = (ye) => {
                    var We = Bp();
                    X("click", We, function(...Q) {
                      t.oncancel?.apply(this, Q);
                    }), b(ye, We);
                  };
                  K(Se, (ye) => {
                    e(s) || ye(ve);
                  });
                }
                var he = v(Se, 2);
                I(
                  (ye) => {
                    Z = Ye(ne, 1, "svelte-1p70u5a", null, Z, ye), N(fe, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), X("click", he, function(...ye) {
                  t.oncontinue?.apply(this, ye);
                }), b(W, Y);
              };
              K($, (W) => {
                t.running ? W(ee) : W(ue, -1);
              });
            }
            I(
              (W) => {
                N(F, `${W ?? ""} `), N(G, t.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), b(T, z);
          };
          K(C, (T) => {
            t.running !== "drop" && T(D);
          });
        }
        I(
          (T) => {
            ge(S, "title", t.batch?.source), N(R, `${T ?? ""} `);
          },
          [
            () => t.batch ? hl(t.batch.source, 72) : ""
          ]
        ), b(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
qt(["click"]);
var Yp = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Kp = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Gp = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Xp(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Ut(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => e(a)?.batch ?? null), i = /* @__PURE__ */ B(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      p(a, await Aa.status(), !0), p(r, "");
    } catch (_) {
      p(r, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (g) {
      await c(), p(r, g.message, !0);
    }
  }
  zt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = _ ? `${_}…` : g ?? "Add photos";
  }), wn(() => {
    let _ = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), _ = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(_);
  });
  function d() {
    p(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var m = ea(), h = Xe(m);
  {
    var w = (_) => {
      {
        let g = /* @__PURE__ */ B(() => e(a).error || e(r));
        Ap(_, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Aa.add),
          oncancel: () => u(Aa.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, k = (_) => {
      var g = Gp(), x = Xe(g);
      Mo(x, {});
      var S = v(x, 2), R = f(S);
      {
        var C = (L) => {
          var E = Yp(), F = f(E);
          I(() => N(F, e(r) || "Loading…")), b(L, E);
        }, D = (L) => {
          var E = Kp();
          b(L, E);
        }, T = (L) => {
          {
            let E = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Cp(L, {
              onscan: (F) => u(() => Aa.scan(F)),
              get error() {
                return e(E);
              }
            });
          }
        }, z = (L) => {
          jg(L, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, O = (L) => {
          {
            let E = /* @__PURE__ */ B(() => e(i) === "start" ? null : e(l)), F = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Up(L, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(F);
              },
              onstop: () => u(Aa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Aa.add() : Aa.scan()),
              oncancel: () => u(Aa.drop)
            });
          }
        };
        K(R, (L) => {
          e(a) === null ? L(C) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? L(T, 2) : e(i) === "done" && !e(a).running ? L(z, 3) : L(O, -1) : L(D, 1);
        });
      }
      b(_, g);
    };
    K(h, (_) => {
      e(i) === "review" && !e(a).running ? _(w) : _(k, -1);
    });
  }
  b(n, m), jt();
}
class Vp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Du(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Jp = /\(.+\)/, Zp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Qp extends Vp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Jp.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Zp.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Cv(s, "change", o)
    );
  }
}
const Fs = "G:\\photos", Sc = [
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
    toRule: (n) => ({ column: "dir_segment", op: "=", value: n.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (n) => n.key === "" ? "(no extension)" : n.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (n) => ({ column: "ext", op: "=", value: n.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (n) => n.key === "unknown" ? "unknown" : n.key.startsWith(">") ? `over ${n.key.slice(1)} px` : `${n.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (n) => n.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : n.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(n.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (n) => ({ column: "dims", op: "=", value: n.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (n) => n.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (n) => ({
      column: "camera",
      op: "=",
      value: n.key === "exif camera" ? 1 : 0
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
    toRule: (n, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Fs}\\${t}\\${n.key}` : `${Fs}\\${n.key}`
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
    toRule: (n) => ({ column: "dir_under", op: "=", value: n.key })
  }
];
function Rd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Fs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Di(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function $p(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Mc = { width: "wide", height: "tall", long_edge: "on the long side" };
function $o(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Mc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Mc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function e1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Pd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && e1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const zo = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = t1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  I(
    (w, k) => {
      Ye(l, 1, dl(t()), "svelte-1vgp6n7"), N(i, a()), N(d, w), N(h, k);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : ta(s())
    ]
  ), b(n, o);
};
var t1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), n1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function a1(n, t) {
  Dt(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => r() === "loading");
  var c = n1(), u = f(c);
  let d;
  var m = v(f(u), 2), h = f(m);
  zo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  zo(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), _ = v(f(k), 2), g = f(_);
  let x;
  var S = f(g);
  zo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = v(S, 2);
  zo(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var C = v(g, 2), D = f(C), T = v(_, 2);
  let z;
  var O = f(T);
  {
    var L = (G) => {
      var U = fn("This can take half a minute.");
      b(G, U);
    }, E = (G) => {
      var U = fn("Rules changed since this count. Recounting can take half a minute.");
      b(G, U);
    }, F = (G) => {
      var U = fn();
      I(() => N(U, `Saved rules only, counted at ${s() ?? ""}.`)), b(G, U);
    }, H = (G) => {
      var U = fn("Not counted yet.");
      b(G, U);
    };
    K(O, (G) => {
      e(i) ? G(L) : o() ? G(E, 1) : r() ? G(F, 2) : G(H, -1);
    });
  }
  I(() => {
    d = Ye(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ye(g, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), C.disabled = e(i), N(D, e(i) ? "Counting…" : "Recount"), z = Ye(T, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), X("click", C, function(...G) {
    t.onfiles?.apply(this, G);
  }), b(n, c), jt();
}
qt(["click"]);
function zd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function r1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function s1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Od(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Ec = "";
var o1 = /* @__PURE__ */ M('<span class="badge"> </span>'), l1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), i1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), c1 = /* @__PURE__ */ M('<button class="link">Share</button>'), u1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), d1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), f1 = /* @__PURE__ */ M('<span class="n"> </span>'), v1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), h1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), g1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), p1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Cd(n, t) {
  Dt(t, !0);
  let a = re(t, "dimensions", 19, () => []), r = re(t, "filters", 19, () => ({})), s = re(t, "onfilter", 3, () => {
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
  }, i = (C) => {
    const [D, T] = [
      l[a()[C - 1]?.name],
      l[a()[C].name]
    ];
    return D !== void 0 && T !== void 0 && D !== T;
  };
  let c = /* @__PURE__ */ V(Ut(Ec)), u = /* @__PURE__ */ V("");
  const d = (C) => r()[C] ?? [], m = /* @__PURE__ */ B(() => a().find((C) => C.name === e(c)) ?? a().find((C) => d(C.name).length > 0) ?? a().find(({ one: C, options: D }) => !C && D.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ B(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ B(() => (e(m)?.options ?? []).filter((C) => e(h).every((D) => C.label.toLowerCase().includes(D))));
  function k(C) {
    p(c, Ec = C, !0), p(u, "");
  }
  function _(C) {
    C.key !== "Escape" || !e(u) || (C.preventDefault(), C.stopPropagation(), p(u, ""));
  }
  var g = p1(), x = f(g);
  St(x, 23, a, (C) => C.name, (C, D, T, z) => {
    const O = /* @__PURE__ */ B(() => d(e(D).name).length);
    var L = l1();
    let E;
    var F = f(L), H = f(F), G = v(F, 2);
    {
      var U = (oe) => {
        var ce = o1(), $ = f(ce);
        I(() => N($, e(O))), b(oe, ce);
      };
      K(G, (oe) => {
        e(O) && oe(U);
      });
    }
    I(
      (oe) => {
        E = Ye(L, 1, "item kind svelte-19tg5h7", null, E, oe), ge(L, "aria-selected", e(D) === e(m)), ge(L, "data-current", e(D) === e(m)), N(H, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(m),
          starts: i(e(T))
        })
      ]
    ), X("click", L, () => k(e(D).name)), b(C, L);
  });
  var S = v(x, 2);
  {
    var R = (C) => {
      var D = g1(), T = f(D), z = f(T), O = f(z), L = v(z, 2);
      {
        var E = (ee) => {
          var ue = i1();
          X("click", ue, () => location.assign("/people")), b(ee, ue);
        }, F = (ee) => {
          var ue = c1();
          X("click", ue, () => location.assign("/accounts")), b(ee, ue);
        };
        K(L, (ee) => {
          e(m).name === "person" && !gn ? ee(E) : e(m).name === "person" && ls && ee(F, 1);
        });
      }
      var H = v(L, 2);
      {
        var G = (ee) => {
          var ue = u1();
          X("click", ue, () => s()(e(m).name, [])), b(ee, ue);
        }, U = /* @__PURE__ */ B(() => d(e(m).name).length);
        K(H, (ee) => {
          e(U) && ee(G);
        });
      }
      var oe = v(T, 2);
      {
        var ce = (ee) => {
          var ue = d1();
          I(() => ge(ue, "aria-label", `Search ${e(m).title ?? ""}`)), X("keydown", ue, _), gs(ue, () => e(u), (W) => p(u, W)), b(ee, ue);
        };
        K(oe, (ee) => {
          e(m).options.length > o && ee(ce);
        });
      }
      var $ = v(oe, 2);
      St(
        $,
        21,
        () => e(w),
        (ee) => ee.value,
        (ee, ue) => {
          const W = /* @__PURE__ */ B(() => r1(e(m), r(), e(ue).value));
          var Y = v1();
          let ne;
          var Z = f(Y), fe = v(Z, 2), Se = f(fe), ve = v(fe, 2);
          {
            var he = (ye) => {
              var We = f1(), Q = f(We);
              I((_e) => N(Q, _e), [() => ft(e(ue).count)]), b(ye, We);
            };
            K(ve, (ye) => {
              e(ue).count !== null && ye(he);
            });
          }
          I(() => {
            ne = Ye(Y, 1, "item", null, ne, { on: e(W) }), ge(Y, "role", e(m).one ? "radio" : "checkbox"), ge(Y, "aria-checked", e(W)), ge(Y, "title", e(ue).label), Ye(Z, 1, dl(e(m).one ? "tickmark" : "box")), N(Se, e(ue).label);
          }), X("click", Y, () => s()(e(m).name, s1(e(m), r(), e(ue).value))), b(ee, Y);
        },
        (ee) => {
          var ue = h1(), W = f(ue);
          I((Y) => N(W, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), b(ee, ue);
        }
      ), I(() => {
        ge(D, "aria-label", e(m).title), N(O, e(m).title), ge($, "role", e(m).one ? "radiogroup" : null), ge($, "aria-label", e(m).one ? e(m).title : null);
      }), b(C, D);
    };
    K(S, (C) => {
      e(m) && C(R);
    });
  }
  b(n, g), jt();
}
qt(["click", "keydown"]);
const Ld = "photolib.mix";
function m1(n, t) {
  return n[t.name] ?? t.start;
}
function w1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Nd(n) {
  return Object.keys(n).length > 0;
}
function Tc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Ac(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function _1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function b1() {
  try {
    const n = JSON.parse(localStorage.getItem(Ld) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function y1(n) {
  try {
    localStorage.setItem(Ld, JSON.stringify(n));
  } catch {
  }
  return n;
}
var x1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), k1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), S1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), M1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Id(n, t) {
  Dt(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(Ut({ ...r() }));
  const l = yd((x) => s()(x), 220);
  ch(() => l.now(Xi(e(o))));
  const i = /* @__PURE__ */ B(() => a().flatMap((x) => x.sliders));
  function c(x, S) {
    p(o, w1(e(o), x, S), !0), l(Xi(e(o)));
  }
  function u(x) {
    p(o, x, !0), l.now(x);
  }
  var d = M1(), m = f(d), h = v(f(m), 2), w = v(h, 2);
  {
    var k = (x) => {
      var S = x1();
      X("click", S, () => u({})), b(x, S);
    }, _ = /* @__PURE__ */ B(() => Nd(e(o)));
    K(w, (x) => {
      e(_) && x(k);
    });
  }
  var g = v(m, 2);
  St(g, 21, a, (x) => x.title, (x, S) => {
    var R = S1(), C = f(R), D = f(C), T = v(C, 2);
    St(T, 17, () => e(S).sliders, (z) => z.name, (z, O) => {
      const L = /* @__PURE__ */ B(() => m1(e(o), e(O)));
      var E = k1();
      let F;
      var H = f(E), G = f(H), U = v(H, 2);
      let oe;
      var ce = f(U);
      I(
        ($) => {
          ge(E, "title", e(O).about), F = Ye(E, 1, "svelte-1t49skv", null, F, { moved: e(O).name in e(o) }), N(G, e(O).label), oe = Vt(U, "", oe, { "--at": (e(L) + 100) / 200 }), hr(ce, e(L)), ge(ce, "aria-label", e(O).label), ge(ce, "aria-valuetext", $);
        },
        [
          () => e(L) === 0 ? "Not counted" : `${Math.abs(e(L))}% ${e(L) < 0 ? "less" : "more"}`
        ]
      ), X("input", ce, ($) => c(e(O), $.currentTarget.valueAsNumber)), X("dblclick", ce, () => c(e(O), e(O).start)), b(z, E);
    }), I(() => N(D, e(S).title)), b(x, R);
  }), X("click", h, () => u(_1(e(i)))), b(n, d), jt();
}
qt(["click", "input", "dblclick"]);
var E1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function eo(n, t) {
  Dt(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ V(null);
  wn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = E1();
  let o;
  var l = f(s);
  So(l, () => t.children), Yn(s, (i) => p(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), I(() => {
    ge(s, "aria-label", t.label), o = Vt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    gl?.apply(this, i);
  }), ka(1, s, () => Qo, () => ({ duration: 180 })), ka(2, s, () => Qo, () => ({ duration: 110 })), b(n, s), jt();
}
qt(["keydown"]);
var T1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), A1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), R1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), P1 = /* @__PURE__ */ M("<!> <!>", 1), z1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), O1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Dd(n, t) {
  Dt(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => a()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(R) {
    const C = { ...t.stacking, ...R };
    r().photos > 0 ? p(c, C, !0) : o()(C);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var m = O1(), h = f(m), w = v(f(h), 2);
  let k;
  var _ = v(h, 2);
  {
    var g = (R) => {
      var C = P1(), D = Xe(C);
      {
        var T = (L) => {
          var E = A1(), F = v(f(E), 2);
          St(F, 21, () => e(l), (U) => U.value, (U, oe) => {
            var ce = T1();
            let $;
            var ee = f(ce);
            I(() => {
              $ = Ye(ce, 1, "segment", null, $, { on: e(oe).value === e(i) }), ge(ce, "aria-checked", e(oe).value === e(i)), N(ee, e(oe).label);
            }), X("click", ce, () => d(e(oe).value)), b(U, ce);
          });
          var H = v(F, 2), G = f(H);
          I((U) => N(G, U), [
            () => e(l).find((U) => U.value === e(i))?.hint ?? ""
          ]), b(L, E);
        };
        K(D, (L) => {
          e(l).length && L(T);
        });
      }
      var z = v(D, 2);
      {
        var O = (L) => {
          var E = R1();
          b(L, E);
        };
        K(z, (L) => {
          s() && L(O);
        });
      }
      b(R, C);
    };
    K(_, (R) => {
      t.stacking.on && R(g);
    });
  }
  var x = v(_, 2);
  {
    var S = (R) => {
      var C = z1(), D = f(C), T = f(D), z = v(D, 2), O = f(z), L = v(O, 2);
      I(
        (E) => N(T, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", O, () => p(c, null)), X("click", L, () => {
        const E = e(c);
        p(c, null), o()(E);
      }), b(R, C);
    };
    K(x, (R) => {
      e(c) && R(S);
    });
  }
  I(() => {
    ge(h, "aria-checked", t.stacking.on), k = Ye(w, 1, "switch", null, k, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), b(n, m), jt();
}
qt(["click"]);
var C1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), L1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), N1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function jd(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = N1(), s = v(f(r), 2);
  St(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = L1(), c = f(i);
    {
      var u = (k) => {
        var _ = C1();
        I(() => ge(_, "src", `/f/${e(l).face ?? ""}`)), b(k, _);
      };
      K(c, (k) => {
        e(l).face && k(u);
      });
    }
    var d = v(c, 2), m = f(d), h = v(d, 2), w = f(h);
    I(
      (k) => {
        i.disabled = a(), N(m, `Not ${e(l).name ?? ""}`), N(w, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), X("click", i, () => t.onnot(e(l))), b(o, i);
  }), b(n, r), jt();
}
qt(["click"]);
var I1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function D1(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ V(null);
  const o = /* @__PURE__ */ B(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  wn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = I1();
  let i;
  var c = f(l);
  jd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Yn(l, (u) => p(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), I(() => i = Vt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...u) {
    gl?.apply(this, u);
  }), ka(1, l, () => js, () => ({ duration: 160 })), ka(2, l, () => js, () => ({ duration: 100 })), b(n, l), jt();
}
qt(["keydown"]);
const On = 4, Us = 220, Fd = 380, el = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Rc = 384, j1 = 0.9;
function F1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Rc ? !1 : Math.max(t, a) * r >= Rc * j1;
}
const B1 = 3;
function Bd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (el[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function pl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const ji = 28, ii = 34, H1 = 24, tl = 28, Hd = 14, Pc = 6, q1 = 2, W1 = 0.375, U1 = 0.95, Y1 = 2e-3, K1 = 0.01, G1 = 0.12, X1 = 960, V1 = 0.02, J1 = 800, Z1 = 640, Q1 = 1.5, $1 = 3, em = [1, 0.9, 0.8, 0.7], qd = 76, zc = 48, Wn = (n) => n.t ?? 0;
function ci(n, t, a) {
  return t === 0 || Wn(n[t]) !== Wn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Fi = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Fi && s < n.length && Wn(n[s]) === Wn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Oc = 2 ** 20;
function tm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Wn(n[t]) !== Wn(n[t - 1]);
  let d = s && t > 0 && !u ? Dr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(pl(n[h]) * Oc) / Oc, k = s ? Dr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Bd(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
  }
  const m = (h, w) => c[w - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, w) => l[w - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: m,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => m(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, w) {
      const k = m(h + 1, w), _ = o ? (tl + On) * m(h, w) + Hd * k : (ji - On) * k;
      return (a - On * (w - h - 1) - _ + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function nm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let _ = n, g; _ < t; _ = g) {
    for (g = _ + 1; g < t && !l(g); ) g++;
    (s || !l(_) || o(_, g) < a * U1) && u.fill(1, _ - n, g - n);
  }
  const d = (_) => _ === n || _ === t || l(_) || u[_ - n] === 1, m = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  m[0] = 0;
  for (let _ = n + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const g = _ === t ? r : l(_), x = u[_ - 1 - n];
    for (let S = _ - 1; S >= n && !(u[S - n] !== x || x && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const R = o(S, _);
      let C = Math.log(R / a) ** 2;
      if (R < a && C >= m[_ - n]) break;
      let D = 0;
      if (R > a) {
        const z = Y1 + (g ? K1 : G1) * (1 - a / R);
        _ === t && !r ? C = 0 : !s && z < C && ([C, D] = [z, 1]);
      }
      s && !l(S) && i(S + 1, _) && (C += V1);
      const T = m[S - n] + C;
      T < m[_ - n] && (m[_ - n] = T, h[_ - n] = S, w[_ - n] = D);
    }
  }
  const k = [];
  for (let _ = t; _ > n; _ = k[0].from) {
    const g = h[_ - n];
    k.unshift({ from: g, to: _, height: o(g, _), short: w[_ - n] === 1 });
  }
  return k;
}
function am(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Fi, d = tm(n, t, a, o, l, i), m = a <= Z1 && c >= Fd, h = m ? a * Q1 : c / (1 + W1 * c / a), w = m ? a * $1 : J1, k = a <= X1;
  let _ = t, g = t;
  for (; _ < u; ) {
    for (; g < u && d.wide(_, g) * h < a * Pc; ) g++;
    const x = d.wide(_, g) * h < a * Pc;
    if (x && !r) break;
    const S = nm(_, g, h, x, k, d);
    x || (S.length = Math.max(1, S.length - q1));
    for (const R of S) {
      const C = R.short || R.height > w;
      s(R.from, R.to, Math.round(C ? h : R.height), C), _ = R.to;
    }
  }
  return _;
}
function qo(n, t, a, r, s, o, l = null, i = !1, c = Us) {
  for (; ; ) {
    const u = a < t.length ? Wn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Wn(t[d]) === u; ) d++;
    const m = d < t.length, h = m ? t.slice(0, d) : t;
    if (a = rm(n, h, a, r, m || s, o, l, i, c * em[u]), !m) return a;
  }
}
function rm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return am(t, a, r, s, (h, w, k, _ = !1) => {
    const g = [];
    for (let C = h; l && C < w; C++) {
      if (!ci(t, C, l)) continue;
      const D = Dr(t, C, l), z = C === 0 || Wn(t[C]) !== Wn(t[C - 1]) ? void 0 : Dr(t, C - 1, l);
      g.push({ at: C, day: D, month: z === void 0 || D?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const x = Wn(t[h]), S = x > 0 && (h === 0 || Wn(t[h - 1]) !== x), R = (g.length && !i ? ii + (h > 0 && !S ? H1 : 0) : 0) + (S ? qd : 0);
    n.push({ top: d + R, height: k, from: h, to: w, lead: R, loose: _, days: g, beside: i, part: S ? x : 0 }), d += R + k + On;
  }, o, l, i, c);
}
function wr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += tl + On + (l > n.from ? Hd : 0) : l > n.from && (o += ji - On));
    const i = Bd(r, t[l]), c = Math.round(pl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
  }
  return s;
}
function Rl(n, t, a, r) {
  const s = sm(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + qd - zc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: zc }, ...s];
}
function sm(n, t, a, r) {
  if (!n.days.length) return [];
  const s = wr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - tl;
    return { ...o, beside: !0, leads: l === 0, x: i, w: tl, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - ji / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - ii, height: ii };
  });
}
function om(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function oo(n, t) {
  return el[n] ? om(t, el[n].steps.length) : [];
}
function Bi(n, t, a, r) {
  const { steps: s, lean: o } = el[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + B1 * (u + 1) / t) };
  });
}
function Pl(n, t, a, r, s) {
  const o = Gn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of wr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Gn(n, t, a) {
  if (!n.length) return null;
  let r = 0, s = n.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    n[l].top + n[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = n.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    n[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Bs = [95, 125, 165, Us, 290, Fd], Hi = Bs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Bs[t - 1] * n)), n] : [n]);
function zs(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Hi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const mo = Bs[0], qi = Bs[Bs.length - 1], Wd = "photos.zoom";
function uo(n, t, a = Bs) {
  const r = zs(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Ud(n) {
  return 100 * Math.log(n / mo) / Math.log(qi / mo);
}
function Yd(n) {
  return Math.round(mo * (qi / mo) ** (n / 100));
}
function lm() {
  const n = Number(localStorage.getItem(Wd));
  return n >= mo && n <= qi ? n : Us;
}
function im(n) {
  return localStorage.setItem(Wd, String(n)), n;
}
var cm = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), um = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Cc(n, t) {
  Dt(t, !0);
  const a = (m, h = $t, w = $t, k = $t, _ = $t, g = $t, x = $t, S = $t, R = $t) => {
    const C = /* @__PURE__ */ B(() => uo(t.size, h()));
    var D = cm(), T = f(D), z = f(T);
    I(() => {
      ge(D, "title", k()), ge(D, "aria-label", w()), ge(D, "aria-disabled", e(C) === null), ge(z, "x", _()), ge(z, "y", g()), ge(z, "width", x()), ge(z, "height", S()), ge(z, "rx", R());
    }), X("click", D, () => e(C) !== null && t.onzoom(e(C))), b(m, D);
  }, r = /* @__PURE__ */ B(() => Ud(t.size));
  function s(m) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!h) return;
    m.preventDefault();
    const w = uo(t.size, h, Hi);
    w !== null && t.onzoom(w);
  }
  var o = um(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (m) => {
      c = Vt(i, "", c, { "--at": e(r) / 100 }), ge(u, "aria-valuetext", `${m ?? ""} pixels tall`), hr(u, e(r));
    },
    [() => zs(t.size)]
  ), X("keydown", u, s), X("input", u, (m) => t.onzoom(Yd(m.currentTarget.valueAsNumber))), b(n, o), jt();
}
qt(["click", "keydown", "input"]);
var dm = /* @__PURE__ */ M('<span class="badge"> </span>'), fm = /* @__PURE__ */ M("Filters<!>", 1), vm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), hm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), gm = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), pm = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), mm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), wm = /* @__PURE__ */ M("<div><!> <!></div>"), _m = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), bm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ym = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), xm = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), km = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Sm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Mm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Em = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Tm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Am = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rm = /* @__PURE__ */ M("<button>Stack these</button>"), Pm = /* @__PURE__ */ M('<button class="menu go"> </button>'), zm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), Om = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Cm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Lm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Nm = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Im = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Dm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function jm(n, t) {
  Dt(t, !0);
  const a = (Ne, gt = $t, Nt) => {
    let Pt = /* @__PURE__ */ _o(() => pi(Nt?.(), !1));
    var kt = vm();
    let ke;
    var Oe = f(kt);
    {
      var Ge = (tt) => {
        var bt = fn();
        I(() => N(bt, e(We))), b(tt, bt);
      }, Pe = (tt) => {
        var bt = fn("Style");
        b(tt, bt);
      }, rt = (tt) => {
        var bt = fm(), Bt = v(Xe(bt));
        {
          var Ft = (ht) => {
            var At = dm(), Ht = f(At);
            I(() => N(Ht, e(Q))), b(ht, At);
          };
          K(Bt, (ht) => {
            e(Q) && ht(Ft);
          });
        }
        b(tt, bt);
      }, it = (tt) => {
        var bt = fn();
        I(() => N(bt, i().on ? "Stacks" : "Stacks off")), b(tt, bt);
      };
      K(Oe, (tt) => {
        gt() === "sort" ? tt(Ge) : gt() === "mix" ? tt(Pe, 1) : gt() === "filters" ? tt(rt, 2) : tt(it, -1);
      });
    }
    I(() => {
      ke = Ye(kt, 1, "menu svelte-zne36e", null, ke, { open: e(Y) === gt(), on: e(Pt) }), ge(kt, "aria-expanded", e(Y) === gt());
    }), X("click", kt, (tt) => Qe(gt(), tt)), b(Ne, kt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), m = re(t, "loading", 3, !1), h = re(t, "day", 3, null), w = re(t, "selecting", 3, !1), k = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = re(t, "onfilter", 3, () => {
  }), g = re(t, "onsort", 3, () => {
  }), x = re(t, "mixes", 3, null), S = re(t, "mix", 19, () => ({})), R = re(t, "onmix", 3, () => {
  }), C = re(t, "ondates", 3, () => {
  }), D = re(t, "onstack", 3, () => {
  }), T = re(t, "onzoom", 3, () => {
  }), z = re(t, "onclear", 3, () => {
  }), O = re(t, "onday", 3, () => {
  }), L = re(t, "onleaveday", 3, () => {
  }), E = re(t, "onselecting", 3, () => {
  }), F = re(t, "oncopy", 3, () => {
  }), H = re(t, "ondeselect", 3, () => {
  }), G = re(t, "onstackthese", 3, null), U = re(t, "ontakeout", 3, null), oe = re(t, "seeingOut", 3, !1), ce = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), ee = re(t, "fixing", 3, !1), ue = re(t, "ontriage", 3, () => {
  }), W = re(t, "onsignout", 3, null), Y = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ne = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(0), fe = /* @__PURE__ */ V(null);
  const Se = /* @__PURE__ */ B(() => u() ?? c()), ve = /* @__PURE__ */ B(() => i().on ? d() ?? 0 : 0), he = /* @__PURE__ */ B(() => zd(r(), s())), ye = /* @__PURE__ */ B(() => r()?.sorts ?? []), We = /* @__PURE__ */ B(() => e(ye).find((Ne) => Ne.value === o())?.label ?? o()), Q = /* @__PURE__ */ B(() => Object.values(s()).reduce((Ne, gt) => Ne + gt.length, 0)), _e = /* @__PURE__ */ B(() => Od(e(he), s()));
  function ie(Ne) {
    _()(Ne.dimension, s()[Ne.dimension].filter((gt) => gt !== Ne.value));
  }
  let me = /* @__PURE__ */ V(!1);
  const Ve = /* @__PURE__ */ B(() => e(Y) === "filters" ? e(me) : e(_e).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ke = /* @__PURE__ */ B(() => Math.min($e[e(Y)] ?? 0, e(Z))), Ce = /* @__PURE__ */ B(() => Math.max(0, Math.min((e(fe)?.offsetLeft ?? 0) - 13, e(Z) - e(Ke))));
  function Qe(Ne, gt) {
    p(fe, gt.currentTarget, !0), p(me, e(_e).length > 0), p(Y, e(Y) === Ne ? "" : Ne, !0);
  }
  function Ee() {
    p(Y, ""), e(fe)?.focus({ preventScroll: !0 });
  }
  function Je(Ne) {
    Ne.key === "Escape" && e(Y) && Ee();
  }
  let ot = /* @__PURE__ */ V(
    0
    // of the button the list of who is selected stands over
  );
  function yt(Ne) {
    const { left: gt, width: Nt } = Ne.currentTarget.getBoundingClientRect();
    p(ot, gt + Nt / 2), Qe("who", Ne);
  }
  function Ie(Ne) {
    p(Y, ""), $()(Ne);
  }
  function Ze(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  function pe(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  zt(() => {
    h()?.day, p(Y, "");
  }), wn(() => {
    const Ne = new ResizeObserver(([gt]) => {
      const Nt = Math.round(gt.borderBoxSize?.[0]?.blockSize ?? gt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Nt + "px");
    });
    return Ne.observe(e(ne)), () => {
      Ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = Dm();
  Ot("keydown", mn, Je), Ot("pointerdown", mn, Ze), Ot("focusin", mn, pe);
  var Te = Xe(be), je = f(Te), at = f(je);
  let pt;
  var Rt = f(at), le = f(Rt), te = f(le), Ae = v(le, 2), De = f(Ae), ct = v(Ae, 2);
  {
    var xt = (Ne) => {
      var gt = hm(), Nt = v(Xe(gt), 2), Pt = f(Nt), kt = v(Nt, 2), ke = f(kt);
      I(
        (Oe) => {
          N(Pt, Oe), N(ke, e(ve) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ve))]
      ), b(Ne, gt);
    };
    K(ct, (Ne) => {
      e(ve) && Ne(xt);
    });
  }
  Rn(at, (Ne) => Pn?.(Ne));
  var He = v(je, 2), Le = f(He);
  let ut;
  var mt = f(Le);
  {
    var Mt = (Ne) => {
      var gt = gm(), Nt = Xe(gt), Pt = f(Nt), kt = v(Nt, 2), ke = f(kt), Oe = v(ke, 2), Ge = f(Oe), Pe = v(Oe, 2), rt = v(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var tt = v(it, 2);
      Cc(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var bt = v(tt, 2);
      ei(bt, {}), I(
        (Bt, Ft, ht) => {
          ge(ke, "title", Bt), ke.disabled = !h().previous, N(Ge, Ft), ge(Pe, "title", ht), Pe.disabled = !h().next;
        },
        [
          () => h().previous ? mr(h().previous) : "No earlier photos",
          () => mr(h().day),
          () => h().next ? mr(h().next) : "No later photos"
        ]
      ), X("click", Pt, () => L()()), X("click", ke, () => O()(h().previous)), X("click", Pe, () => O()(h().next)), b(Ne, gt);
    }, vt = (Ne) => {
      var gt = _m(), Nt = Xe(gt), Pt = f(Nt);
      a(Pt, () => "sort");
      var kt = v(Pt, 2);
      {
        var ke = (Ht) => {
          {
            let Wt = /* @__PURE__ */ B(() => Nd(S()));
            a(Ht, () => "mix", () => e(Wt));
          }
        };
        K(kt, (Ht) => {
          x() && Ht(ke);
        });
      }
      var Oe = v(kt, 2);
      a(Oe, () => "filters", () => e(Q) > 0);
      var Ge = v(Oe, 2);
      a(Ge, () => "stacks", () => !i().on);
      var Pe = v(Ge, 2);
      let rt;
      var it = v(Pe, 2);
      {
        var tt = (Ht) => {
          var Wt = wm();
          let kn;
          var _n = f(Wt);
          St(_n, 17, () => e(_e), (Jt) => Jt.dimension + " " + Jt.value, (Jt, Zt) => {
            var Sn = pm(), Wa = f(Sn), un = f(Wa);
            I(() => {
              ge(Sn, "title", `${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), ge(Sn, "aria-label", `Remove ${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), N(un, e(Zt).label);
            }), X("click", Sn, () => ie(e(Zt))), b(Jt, Sn);
          });
          var Jn = v(_n, 2);
          {
            var In = (Jt) => {
              var Zt = mm();
              X("click", Zt, () => z()()), b(Jt, Zt);
            };
            K(Jn, (Jt) => {
              e(_e).length > 1 && Jt(In);
            });
          }
          I(() => kn = Ye(Wt, 1, "chips svelte-zne36e", null, kn, { waiting: !e(Ve) })), b(Ht, Wt);
        };
        K(it, (Ht) => {
          (e(_e).length || e(Ve)) && Ht(tt);
        });
      }
      var bt = v(Nt, 2), Bt = f(bt);
      Cc(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ft = v(Bt, 2);
      ei(Ft, {});
      var ht = v(Ft, 2);
      let At;
      I(() => {
        rt = Ye(Pe, 1, "menu svelte-zne36e", null, rt, { on: w() }), ge(Pe, "aria-checked", w()), At = Ye(ht, 1, "menu round svelte-zne36e", null, At, { open: e(Y) === "more" }), ge(ht, "aria-expanded", e(Y) === "more");
      }), X("click", Pe, () => E()(!w())), X("click", ht, (Ht) => Qe("more", Ht)), b(Ne, gt);
    };
    K(mt, (Ne) => {
      h() ? Ne(Mt) : Ne(vt, -1);
    });
  }
  Rn(Le, (Ne) => Pn?.(Ne));
  var J = v(Le, 2);
  {
    var xe = (Ne) => {
      eo(Ne, {
        label: "Sort",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          var Pt = km(), kt = Xe(Pt);
          St(kt, 23, () => e(ye), (Ge) => Ge.value, (Ge, Pe, rt) => {
            var it = bm();
            let tt;
            var bt = f(it), Bt = f(bt);
            I(() => {
              tt = Ye(it, 1, "item svelte-zne36e", null, tt, {
                pair: e(rt) > 0 && e(rt) % 2 === 0,
                on: e(Pe).value === o()
              }), ge(it, "aria-checked", e(Pe).value === o()), ge(it, "data-current", e(Pe).value === o()), N(Bt, e(Pe).label);
            }), X("click", it, () => {
              g()(e(Pe).value), Ee();
            }), b(Ge, it);
          });
          var ke = v(kt, 2);
          {
            var Oe = (Ge) => {
              var Pe = xm(), rt = v(f(Pe), 2);
              St(rt, 21, () => Ci, (it) => it.value, (it, tt) => {
                var bt = ym();
                let Bt;
                var Ft = f(bt);
                I(() => {
                  Bt = Ye(bt, 1, "segment", null, Bt, { on: e(tt).value === l() }), ge(bt, "aria-checked", e(tt).value === l()), N(Ft, e(tt).label);
                }), X("click", bt, () => C()(e(tt).value)), b(it, bt);
              }), b(Ge, Pe);
            };
            K(ke, (Ge) => {
              l() !== null && Ge(Oe);
            });
          }
          b(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Ne) => {
      eo(Ne, {
        label: "Style",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          Id(gt, {
            get groups() {
              return x();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Ne) => {
      eo(Ne, {
        label: "Filters",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          Cd(gt, {
            get dimensions() {
              return e(he);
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
    }, wt = (Ne) => {
      eo(Ne, {
        label: "Stacks",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          {
            let Pt = /* @__PURE__ */ B(() => r()?.stacking), kt = /* @__PURE__ */ B(() => !m() && c() !== null && c() === u());
            Dd(gt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(kt);
              },
              get onstack() {
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, _t = (Ne) => {
      eo(Ne, {
        label: "More",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          var Pt = Tm(), kt = f(Pt);
          {
            var ke = (Ge) => {
              var Pe = Mm(), rt = Xe(Pe);
              {
                var it = (bt) => {
                  var Bt = Sm(), Ft = Xe(Bt), ht = v(Ft, 2);
                  X("click", Ft, () => location.assign("/people")), X("click", ht, () => location.assign("/accounts")), b(bt, Bt);
                };
                K(rt, (bt) => {
                  ls && bt(it);
                });
              }
              var tt = v(rt, 2);
              X("click", tt, () => W()()), b(Ge, Pe);
            }, Oe = (Ge) => {
              var Pe = Em(), rt = Xe(Pe), it = v(rt, 2), tt = v(it, 2), bt = v(tt, 2);
              X("click", rt, () => location.assign("/add")), X("click", it, () => location.assign("/people")), X("click", tt, () => ue()()), X("click", bt, () => location.assign("/out")), b(Ge, Pe);
            };
            K(kt, (Ge) => {
              W() ? Ge(ke) : Ge(Oe, -1);
            });
          }
          b(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    K(J, (Ne) => {
      e(Y) === "sort" ? Ne(xe) : e(Y) === "mix" && x() ? Ne(Be, 1) : e(Y) === "filters" ? Ne(et, 2) : e(Y) === "stacks" ? Ne(wt, 3) : e(Y) === "more" && Ne(_t, 4);
    });
  }
  Yn(Te, (Ne) => p(ne, Ne), () => e(ne));
  var lt = v(Te, 2);
  {
    var Tt = (Ne) => {
      var gt = Im(), Nt = Xe(gt), Pt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = Lm(), it = Xe(rt), tt = f(it), bt = f(tt), Bt = v(tt, 2), Ft = f(Bt), ht = v(Bt, 2);
          {
            var At = (un) => {
              var en = Am(), tn = v(Xe(en), 2), na = f(tn), aa = v(tn, 2), bn = f(aa);
              I(
                (ca) => {
                  N(na, ca), N(bn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(k().stacks)]
              ), b(un, en);
            };
            K(ht, (un) => {
              k().stacks && un(At);
            });
          }
          var Ht = v(it, 2);
          {
            var Wt = (un) => {
              var en = Rm();
              let tn;
              I(() => {
                tn = Ye(en, 1, "menu", null, tn, { go: !ce().theirs }), en.disabled = ee();
              }), X("click", en, () => G()()), b(un, en);
            };
            K(Ht, (un) => {
              G() && un(Wt);
            });
          }
          var kn = v(Ht, 2);
          {
            var _n = (un) => {
              var en = Pm(), tn = f(en);
              I(() => {
                en.disabled = ee(), N(tn, oe() ? "Put back" : "Take out");
              }), X("click", en, () => U()()), b(un, en);
            };
            K(kn, (un) => {
              U() && un(_n);
            });
          }
          var Jn = v(kn, 2);
          {
            var In = (un) => {
              const en = /* @__PURE__ */ B(() => {
                const { name: Kn, photos: Fe } = ce().one;
                return { name: Kn, photos: Fe };
              });
              var tn = Om();
              let na;
              var aa = f(tn), bn = f(aa), ca = v(aa, 2);
              {
                var ar = (Kn) => {
                  var Fe = zm(), wa = f(Fe);
                  I((jr) => N(wa, `in ${jr ?? ""}`), [() => ft(e(en).photos)]), b(Kn, Fe);
                };
                K(ca, (Kn) => {
                  e(en).photos < k().photos && Kn(ar);
                });
              }
              I(() => {
                na = Ye(tn, 1, "menu not svelte-zne36e", null, na, { go: ce().theirs }), tn.disabled = ee(), ge(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), N(bn, `Not ${e(en).name ?? ""}`);
              }), X("click", tn, () => Ie(ce().one)), b(un, tn);
            };
            K(Jn, (un) => {
              ce().one && un(In);
            });
          }
          var Jt = v(Jn, 2);
          {
            var Zt = (un) => {
              var en = Cm();
              let tn;
              var na = f(en);
              {
                var aa = (bn) => {
                  var ca = fn("Wrong person");
                  b(bn, ca);
                };
                K(na, (bn) => {
                  ce().one || bn(aa);
                });
              }
              I(() => {
                tn = Ye(en, 1, "menu svelte-zne36e", null, tn, { round: ce().one, open: e(Y) === "who" }), en.disabled = ee(), ge(en, "aria-label", ce().one ? "Somebody else who is not in these" : null), ge(en, "aria-expanded", e(Y) === "who");
              }), X("click", en, yt), b(un, en);
            };
            K(Jt, (un) => {
              ce().all.length > 1 && un(Zt);
            });
          }
          var Sn = v(Jt, 2), Wa = v(Sn, 2);
          I(
            (un) => {
              N(bt, un), N(Ft, k().photos === 1 ? "photo" : "photos");
            },
            [() => ft(k().photos)]
          ), X("click", Sn, () => F()()), X("click", Wa, () => H()()), b(Pe, rt);
        }, ke = (Pe) => {
          var rt = Nm(), it = v(Xe(rt), 2);
          X("click", it, () => E()(!1)), b(Pe, rt);
        };
        K(Pt, (Pe) => {
          k().photos ? Pe(kt) : Pe(ke, -1);
        });
      }
      Rn(Nt, (Pe) => Pn?.(Pe));
      var Oe = v(Nt, 2);
      {
        var Ge = (Pe) => {
          D1(Pe, {
            get x() {
              return e(ot);
            },
            get people() {
              return ce().all;
            },
            get disabled() {
              return ee();
            },
            onnot: Ie
          });
        };
        K(Oe, (Pe) => {
          e(Y) === "who" && ce().all.length && Pe(Ge);
        });
      }
      ka(1, Nt, () => js, () => ({ duration: 180 })), ka(2, Nt, () => js, () => ({ duration: 120 })), b(Ne, gt);
    };
    K(lt, (Ne) => {
      w() && !h() && Ne(Tt);
    });
  }
  I(
    (Ne) => {
      pt = Ye(at, 1, "glass lifts tally svelte-zne36e", null, pt, { paired: i().on, loading: m() }), ge(at, "aria-busy", m()), N(te, Ne), N(De, e(Se) === 1 ? "photo" : "photos"), ut = Ye(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(Se) === null ? "…" : ft(e(Se))]
  ), Ir(He, "clientWidth", (Ne) => p(Z, Ne)), b(n, be), jt();
}
qt(["click"]);
function Fm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Bm(n, { delay: t = 0, duration: a = 400, easing: r = Fm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * m}px;padding-${u[1]}: ${x * h}px;margin-${u[0]}: ${x * w}px;margin-${u[1]}: ${x * k}px;border-${u[0]}-width: ${x * _}px;border-${u[1]}-width: ${x * g}px;min-${i}: 0`
  };
}
var Hm = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function is(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    person: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.8 20a7.2 7.2 0 0 1 14.4 0",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = Hm(), s = f(r);
  I(() => ge(s, "d", a[t.name])), b(n, r);
}
var qm = /* @__PURE__ */ M('<span class="n"> </span>'), Wm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Um = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Ym = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Km = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), Gm = /* @__PURE__ */ M('<a class="item svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), Xm = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp">Kept photos are encrypted, and open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function Vm(n, t) {
  Dt(t, !0), wn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [fl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ B(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((_) => {
      const [g, x] = a[_.edge] ?? [`Up to ${_.edge} pixels`, "To zoom in further"];
      return { ..._, name: g, hint: x };
    })
  ]), s = /* @__PURE__ */ B(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ B(() => `${ta(t.keeping.done)} of ${ta(t.keeping.total)}`), l = /* @__PURE__ */ B(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ B(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = Xm(), u = f(c);
  St(u, 21, () => e(r), (_) => _.edge, (_, g) => {
    var x = Wm();
    let S;
    var R = f(x), C = f(R), D = v(C), T = f(D), z = v(R, 2);
    {
      var O = (L) => {
        var E = qm(), F = f(E);
        I((H) => N(F, H), [() => ta(e(g).bytes)]), b(L, E);
      };
      K(z, (L) => {
        e(g).bytes && L(O);
      });
    }
    I(() => {
      S = Ye(x, 1, "item svelte-1rx2grp", null, S, { on: e(g).edge === t.keeping.level }), ge(x, "aria-checked", e(g).edge === t.keeping.level), N(C, e(g).name), N(T, e(g).hint);
    }), X("click", x, () => e(g).edge !== t.keeping.level && t.onkeep(e(g).edge)), b(_, x);
  });
  var d = v(u, 2);
  {
    var m = (_) => {
      var g = Ym(), x = f(g);
      {
        var S = (D) => {
          var T = Um(), z = f(T);
          let O;
          I(() => O = Vt(z, "", O, { width: `${e(s) * 100}%` })), b(D, T);
        };
        K(x, (D) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && D(S);
        });
      }
      var R = v(x, 2), C = f(R);
      I(() => N(C, e(i))), b(_, g);
    };
    K(d, (_) => {
      t.keeping.level && e(i) && _(m);
    });
  }
  var h = v(d, 2);
  {
    var w = (_) => {
      var g = Km();
      b(_, g);
    }, k = (_) => {
      var g = Gm();
      b(_, g);
    };
    K(h, (_) => {
      t.keeping.app && t.keeping.closed ? _(w) : t.keeping.app && _(k, 1);
    });
  }
  b(n, c), jt();
}
qt(["click"]);
var Jm = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  Dt(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  wn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (m) => {
        const h = (1 - m) ** 3;
        return `opacity: ${Math.min(1, m * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = Jm();
  let l;
  var i = f(o);
  So(i, () => t.children), Yn(o, (c) => p(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), I(() => {
    l = Ye(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ge(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    gl?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), b(n, o), jt();
}
qt(["keydown"]);
var Zm = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Qm(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ B(() => Ud(t.size) / 100);
  function s(_) {
    const g = uo(t.size, _);
    g !== null && t.onzoom(g);
  }
  function o(_) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    g && (_.preventDefault(), _.stopPropagation(), s(g));
  }
  var l = Zm();
  let i, c;
  var u = f(l), d = f(u);
  is(d, { name: "smaller" });
  var m = v(u, 2), h = v(f(m), 4), w = v(m, 2), k = f(w);
  is(k, { name: "larger" }), I(
    (_, g) => {
      i = Ye(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Vt(l, "", c, { "--at": e(r) }), u.disabled = _, ge(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), hr(h, e(r) * 100), w.disabled = g;
    },
    [
      () => uo(t.size, -1) === null,
      () => uo(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", h, (_) => t.onzoom(Yd(_.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => p(a, !0)), X("pointerup", h, () => p(a, !1)), Ot("pointercancel", h, () => p(a, !1)), X("change", h, () => p(a, !1)), X("click", w, () => s(1)), b(n, l), jt();
}
qt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const bs = (n, t = $t, a = $t, r = $t, s) => {
  let o = /* @__PURE__ */ _o(() => pi(s?.(), !1));
  var l = t0(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), I(() => {
    ge(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), b(n, l);
}, Lc = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = r0();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = a0();
    let u;
    var d = f(c);
    I(() => {
      u = Ye(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ge(c, "aria-checked", e(i).value === r()), N(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), b(l, c);
  }), I(() => ge(o, "aria-label", t())), b(n, o);
};
var $m = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), e0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), t0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), n0 = /* @__PURE__ */ M("<!> <!> <!>", 1), a0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), r0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), s0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), o0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), l0 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), i0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), c0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), u0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), d0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), f0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), v0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), h0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), g0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), p0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), m0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), w0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), _0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), b0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), y0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), x0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), k0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), S0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), M0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), E0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), T0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), A0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), R0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function P0(n, t) {
  Dt(t, !0);
  const a = (ke, Oe = $t, Ge = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ _o(() => pi(rt?.(), 0));
    var tt = e0();
    let bt;
    var Bt = f(tt);
    is(Bt, {
      get name() {
        return Ge();
      }
    });
    var Ft = v(Bt, 2);
    {
      var ht = (At) => {
        var Ht = $m(), Wt = f(Ht);
        I(() => N(Wt, e(it))), b(At, Ht);
      };
      K(Ft, (At) => {
        e(it) && At(ht);
      });
    }
    I(() => {
      bt = Ye(tt, 1, "tool svelte-cmxzsd", null, bt, { on: e(fe) === Oe() }), ge(tt, "aria-label", Pe()), ge(tt, "aria-expanded", e(fe) === Oe());
    }), X("click", tt, (At) => yt(Oe(), At)), b(ke, tt);
  }, r = (ke) => {
    var Oe = n0(), Ge = Xe(Oe);
    a(Ge, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = v(Ge, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = v(Pe, 2);
    bs(rt, () => e(ye) === "dark" ? "sun" : "moon", () => e(ye) === "dark" ? "White background" : "Black background", () => () => p(ye, Ri(e(ye) === "dark" ? "light" : "dark"), !0)), b(ke, Oe);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), c = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), d = re(t, "tiles", 3, null), m = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), w = re(t, "day", 3, null), k = re(t, "selecting", 3, !1), _ = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = re(t, "onfilter", 3, () => {
  }), x = re(t, "onsort", 3, () => {
  }), S = re(t, "mixes", 3, null), R = re(t, "mix", 19, () => ({})), C = re(t, "onmix", 3, () => {
  }), D = re(t, "ondates", 3, () => {
  }), T = re(t, "onstack", 3, () => {
  }), z = re(t, "onzoom", 3, () => {
  }), O = re(t, "onclear", 3, () => {
  }), L = re(t, "onday", 3, () => {
  }), E = re(t, "onleaveday", 3, () => {
  }), F = re(t, "onselecting", 3, () => {
  }), H = re(t, "oncopy", 3, () => {
  }), G = re(t, "onstackthese", 3, null), U = re(t, "ontakeout", 3, null), oe = re(t, "seeingOut", 3, !1), ce = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), ee = re(t, "fixing", 3, !1), ue = re(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), W = re(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = re(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ne = re(t, "onkeep", 3, () => {
  }), Z = re(t, "onlookkeep", 3, () => {
  }), fe = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), Se = /* @__PURE__ */ V(0), ve = null, he = /* @__PURE__ */ V(null), ye = /* @__PURE__ */ V(Ut(Ai())), We = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const Q = /* @__PURE__ */ B(() => d() ?? u()), _e = /* @__PURE__ */ B(() => c().on ? m() ?? 0 : 0), ie = /* @__PURE__ */ B(() => zd(s(), o())), me = /* @__PURE__ */ B(() => Od(e(ie), o())), Ve = /* @__PURE__ */ B(() => k() && !w()), $e = (ke, Oe) => `${ft(ke)} ${ke === 1 ? Oe : Oe + "s"}`, Ke = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ B(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ B(() => e(Ce).flatMap((ke, Oe) => Oe % 2 ? [] : [
    {
      name: Ke[ke.value] ?? ke.label,
      ways: e(Ce).slice(Oe, Oe + 2)
    }
  ])), Ee = /* @__PURE__ */ B(() => e(Qe).find(({ ways: ke }) => ke.some((Oe) => Oe.value === l()))), Je = /* @__PURE__ */ B(() => e(Ce).find((ke) => ke.value === l())?.label ?? "");
  function ot(ke) {
    g()(ke.dimension, o()[ke.dimension].filter((Oe) => Oe !== ke.value));
  }
  function yt(ke, Oe) {
    ve = Oe.currentTarget;
    const { left: Ge, width: Pe } = ve.getBoundingClientRect();
    p(Se, Ge + Pe / 2), p(fe, e(fe) === ke ? "" : ke, !0);
  }
  zt(() => e(fe) ? po(() => p(fe, "")) : void 0), zt(() => e(Ve) && !e(fe) ? po(() => F()(!1)) : void 0);
  function Ie(ke) {
    ke.key !== "Escape" || !e(fe) || (p(fe, ""), ve?.focus({ preventScroll: !0 }));
  }
  function Ze() {
    e(We) && ue()(), p(We, !e(We));
  }
  zt(() => {
    if (!e(We)) return;
    const ke = setTimeout(() => p(We, !1), 5e3);
    return () => clearTimeout(ke);
  });
  function pe(ke) {
    ke.target.closest(".out") || p(We, !1), !(!e(fe) || ke.target.closest(".popover, .pill, .corner")) && (ke.preventDefault(), ke.stopPropagation(), p(fe, ""));
  }
  zt(() => {
    w()?.day, e(Ve), p(fe, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(fe) || e(We) ? "hidden" : "visible"));
  const be = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const ke = document.documentElement.style, Oe = new ResizeObserver(() => ke.setProperty("--header-h", `calc(${e(he).offsetHeight}px - var(--header-top))`));
    Oe.observe(e(he));
    for (const [Ge, Pe] of Object.entries(be)) ke.setProperty(Ge, Pe);
    return () => {
      Oe.disconnect();
      for (const Ge in be) ke.removeProperty(Ge);
    };
  });
  var Te = R0();
  Ot("keydown", mn, Ie), Ot("click", mn, pe, !0);
  var je = Xe(Te);
  let at;
  var pt = f(je);
  let Rt;
  var le = f(pt), te = v(pt, 2), Ae = f(te), De = v(te, 2);
  {
    var ct = (ke) => {
      var Oe = s0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "person" }), I(() => Ge = Ye(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(We), beside: Y() })), X("click", Oe, () => W()()), b(ke, Oe);
    };
    K(De, (ke) => {
      W() && !w() && ke(ct);
    });
  }
  var xt = v(De, 2);
  {
    var He = (ke) => {
      var Oe = o0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "keep" }), I(() => {
        Ge = Ye(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(We) }), ge(Oe, "aria-expanded", e(fe) === "keep");
      }), X("click", Oe, (rt) => yt("keep", rt)), b(ke, Oe);
    };
    K(xt, (ke) => {
      Y() && !w() && ke(He);
    });
  }
  var Le = v(xt, 2);
  {
    var ut = (ke) => {
      var Oe = l0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "out" }), I(() => {
        Ge = Ye(Oe, 1, "out svelte-cmxzsd", null, Ge, { open: e(We) }), ge(Oe, "aria-expanded", e(We));
      }), X("click", Oe, Ze), b(ke, Oe);
    };
    K(Le, (ke) => {
      ue() && !w() && ke(ut);
    });
  }
  var mt = v(Le, 2);
  {
    var Mt = (ke) => {
      var Oe = c0();
      St(Oe, 21, () => e(me), (Ge) => Ge.dimension + " " + Ge.value, (Ge, Pe) => {
        var rt = i0(), it = f(rt), tt = f(it);
        I(() => {
          ge(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), N(tt, e(Pe).label);
        }), X("click", rt, () => ot(e(Pe))), b(Ge, rt);
      }), b(ke, Oe);
    };
    K(mt, (ke) => {
      e(me).length && !w() && ke(Mt);
    });
  }
  Yn(je, (ke) => p(he, ke), () => e(he));
  var vt = v(je, 2);
  let J;
  var xe = f(vt);
  {
    var Be = (ke) => {
      var Oe = p0(), Ge = Xe(Oe);
      bs(Ge, () => "close", () => "Stop selecting", () => () => F()(!1));
      var Pe = v(Ge, 2), rt = f(Pe);
      {
        var it = (Ft) => {
          var ht = d0(), At = Xe(ht), Ht = f(At), Wt = v(At, 2);
          {
            var kn = (_n) => {
              var Jn = u0(), In = f(Jn);
              I((Jt) => N(In, Jt), [() => $e(_().stacks, "stack")]), b(_n, Jn);
            };
            K(Wt, (_n) => {
              _().stacks && _n(kn);
            });
          }
          I((_n) => N(Ht, _n), [() => $e(_().photos, "photo")]), b(Ft, ht);
        }, tt = (Ft) => {
          var ht = f0();
          b(Ft, ht);
        };
        K(rt, (Ft) => {
          _().photos ? Ft(it) : Ft(tt, -1);
        });
      }
      var bt = v(Pe, 2);
      {
        var Bt = (Ft) => {
          var ht = g0(), At = Xe(ht);
          {
            var Ht = (Jt) => {
              a(Jt, () => "who", () => "person", () => "Who is not in these photos");
            };
            K(At, (Jt) => {
              ce().all.length && Jt(Ht);
            });
          }
          var Wt = v(At, 2), kn = v(Wt, 2);
          {
            var _n = (Jt) => {
              var Zt = v0();
              I(() => Zt.disabled = ee()), X("click", Zt, () => G()()), b(Jt, Zt);
            };
            K(kn, (Jt) => {
              G() && Jt(_n);
            });
          }
          var Jn = v(kn, 2);
          {
            var In = (Jt) => {
              var Zt = h0(), Sn = f(Zt);
              I(() => {
                Zt.disabled = ee(), N(Sn, oe() ? "Put back" : "Take out");
              }), X("click", Zt, () => U()()), b(Jt, Zt);
            };
            K(Jn, (Jt) => {
              U() && Jt(In);
            });
          }
          X("click", Wt, () => H()()), b(Ft, ht);
        };
        K(bt, (Ft) => {
          _().photos && Ft(Bt);
        });
      }
      b(ke, Oe);
    }, et = (ke) => {
      var Oe = m0(), Ge = Xe(Oe);
      bs(Ge, () => "close", () => "Back to all photos", () => () => E()());
      var Pe = v(Ge, 2);
      bs(Pe, () => "back", () => "Previous day", () => () => L()(w().previous), () => !w().previous);
      var rt = v(Pe, 2);
      bs(rt, () => "next", () => "Next day", () => () => L()(w().next), () => !w().next);
      var it = v(rt, 2);
      r(it), b(ke, Oe);
    }, wt = (ke) => {
      var Oe = w0(), Ge = Xe(Oe);
      a(Ge, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Pe = v(Ge, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = v(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        K(rt, (Bt) => {
          S() && Bt(it);
        });
      }
      var tt = v(rt, 2);
      r(tt);
      var bt = v(tt, 2);
      bs(bt, () => "select", () => "Select", () => () => F()(!0)), b(ke, Oe);
    };
    K(xe, (ke) => {
      e(Ve) ? ke(Be) : w() ? ke(et, 1) : ke(wt, -1);
    });
  }
  Rn(vt, (ke) => Pn?.(ke));
  var _t = v(vt, 2);
  {
    var lt = (ke) => {
      Jr(ke, {
        label: "Filters",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = y0(), rt = Xe(Pe), it = v(f(rt), 2);
          {
            var tt = (ht) => {
              var At = _0(), Ht = Xe(At), Wt = f(Ht), kn = v(Ht, 2);
              I((_n) => N(Wt, _n), [
                () => e(Q) === null ? "" : $e(e(Q), "photo")
              ]), X("click", kn, () => O()()), b(ht, At);
            }, bt = (ht) => {
              var At = b0();
              X("click", At, () => location.assign("/accounts")), b(ht, At);
            };
            K(it, (ht) => {
              e(me).length ? ht(tt) : ls && ht(bt, 1);
            });
          }
          var Bt = v(rt, 2), Ft = f(Bt);
          Cd(Ft, {
            get dimensions() {
              return e(ie);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (ke) => {
      Jr(ke, {
        label: "Sort",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = M0(), rt = v(Xe(Pe), 2), it = f(rt);
          St(it, 21, () => e(Qe), (ht) => ht.name, (ht, At) => {
            var Ht = x0();
            let Wt;
            var kn = f(Ht), _n = f(kn);
            I(() => {
              Wt = Ye(Ht, 1, "item svelte-cmxzsd", null, Wt, { on: e(At) === e(Ee) }), ge(Ht, "aria-checked", e(At) === e(Ee)), N(_n, e(At).name);
            }), X("click", Ht, () => e(At) !== e(Ee) && x()(e(At).ways[0].value)), b(ht, Ht);
          });
          var tt = v(it, 2);
          {
            var bt = (ht) => {
              var At = k0(), Ht = f(At);
              Lc(Ht, () => "Order", () => e(Ee).ways, l, x), b(ht, At);
            };
            K(tt, (ht) => {
              e(Ee) && ht(bt);
            });
          }
          var Bt = v(tt, 2);
          {
            var Ft = (ht) => {
              var At = S0(), Ht = v(f(At), 2);
              Lc(Ht, () => "Dates", () => Ci, i, D), ka(3, At, () => Bm, () => ({ duration: 200 })), b(ht, At);
            };
            K(Bt, (ht) => {
              i() !== null && ht(Ft);
            });
          }
          b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ne = (ke) => {
      Jr(ke, {
        label: "Style",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = E0(), rt = f(Pe);
          Id(rt, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return C();
            }
          }), b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, gt = (ke) => {
      Jr(ke, {
        label: "Stacks",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = T0(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ B(() => s()?.stacking), tt = /* @__PURE__ */ B(() => !h() && u() !== null && u() === d());
            Dd(rt, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(it);
              },
              get selected() {
                return _();
              },
              get none() {
                return e(tt);
              },
              get onstack() {
                return T();
              }
            });
          }
          b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Nt = (ke) => {
      Jr(ke, {
        label: "Keep on this phone",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = A0(), rt = v(Xe(Pe), 2);
          Vm(rt, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return ne();
            },
            get onlook() {
              return Z();
            }
          }), b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (ke) => {
      Jr(ke, {
        label: "Who is not in these photos",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          jd(Oe, {
            get people() {
              return ce().all;
            },
            get disabled() {
              return ee();
            },
            onnot: (Pe) => {
              p(fe, ""), $()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, kt = (ke) => {
      Jr(ke, {
        label: "Zoom",
        get from() {
          return e(Se);
        },
        slim: !0,
        children: (Oe, Ge) => {
          Qm(Oe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    K(_t, (ke) => {
      e(fe) === "filters" ? ke(lt) : e(fe) === "sort" ? ke(Tt, 1) : e(fe) === "mix" && S() ? ke(Ne, 2) : e(fe) === "stacks" ? ke(gt, 3) : e(fe) === "keep" && Y() ? ke(Nt, 4) : e(fe) === "who" && ce().all.length ? ke(Pt, 5) : e(fe) === "zoom" && ke(kt, 6);
    });
  }
  I(
    (ke, Oe) => {
      at = Ye(je, 1, "title svelte-cmxzsd", null, at, { three: W() && Y() && !w() }), ge(pt, "aria-busy", h()), Rt = Ye(pt, 1, "svelte-cmxzsd", null, Rt, { loading: h() }), N(le, ke), N(Ae, Oe), J = Ye(vt, 1, "glass pill svelte-cmxzsd", null, J, { picking: e(Ve) });
    },
    [
      () => w() ? mr(w().day, "short") : e(Q) === null ? "Photos" : $e(e(Q), "photo"),
      () => [
        w() ? e(Q) !== null && $e(e(Q), "photo") : e(Je),
        e(_e) > 0 && $e(e(_e), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), b(n, Te), jt();
}
qt(["click"]);
const fo = 12, Kd = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function z0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(fo)), o = new Uint8Array(await crypto.subtle.encrypt(Kd(s, t, a), n, r)), l = new Uint8Array(fo + o.length);
  return l.set(s), l.set(o, fo), l;
}
const O0 = (n, t, a, r) => crypto.subtle.decrypt(Kd(new Uint8Array(r, 0, fo), t, a), n, new Uint8Array(r, fo)), Wi = "index.json", C0 = /^(sealed|pictures)-(\d+|full)$/, ml = () => navigator.storage.getDirectory(), Ui = (n, t) => `${t ? "pictures" : "sealed"}-${Eo(n)}`;
async function Yi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await ml()).keys()
  ) {
    const [, r, s] = C0.exec(a) ?? [];
    n.includes(r) && t.add(wd(s));
  }
  return [...t];
}
const Gd = () => Yi(["sealed", "pictures"]), Xd = () => Yi(["pictures"]);
async function ui(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await ml()).getDirectoryHandle(Ui(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Wi)).getFile()).text());
  } catch {
  }
  return { folder: r, packs: s };
}
async function Vd(n) {
  (await Xd()).includes(n) && await (await ml()).removeEntry(Ui(n, !0), { recursive: !0 });
}
async function Jd(n) {
  await Vd(n), (await Yi(["sealed"])).includes(n) && await (await ml()).removeEntry(Ui(n, !1), { recursive: !0 });
}
class Zd extends Error {
}
async function Qd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Zd("could not be written", { cause: r });
  }
}
let L0 = 0;
async function $d(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => z0(t, Eo(a), l, i))), o = `${Date.now().toString(36)}-${L0++}`;
  return await Qd(n, o, new Blob(s)), { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function N0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function I0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await O0(t, Eo(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const ef = (n, t) => Qd(n, Wi, JSON.stringify(t));
async function tf(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Wi && t.add(a);
  return t;
}
async function nf(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const D0 = {
  goesOn: !0,
  can: () => !0,
  app: () => pa.version?.() ?? 1,
  // which the first does not say
  level: () => wd(pa.level()),
  choose: (n) => pa.keep(Eo(n)),
  lock: () => pa.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !pa.version && n && this.level() && pa.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(pa.told()));
  },
  async settle() {
    pa.sync();
    for (const n of await Gd()) await Jd(n);
    return null;
  }
};
function j0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const af = "photos.keep", F0 = 4, rf = 3e3, sf = 3e7, zl = () => Math.max(0, Number(localStorage.getItem(af)) || 0), nl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function di({ folder: n, packs: t }) {
  await ef(n, t), nl();
}
async function B0({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${Eo(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = j0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await $d(t.folder, r, n, c));
}
const Nc = (n) => n.reduce((t, a) => t + a, 0);
async function of(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: F0 }, () => t(r).catch(o))), s;
}
async function H0(n, t, a) {
  const r = [];
  for (const i of await Xd()) {
    const { folder: c, packs: u } = await ui(i, { plain: !0 }), d = await tf(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: m }) => d.has(m)) });
  }
  if (!r.length) return;
  const s = Nc(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > sf ? await lf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await ui(i, { create: !0 }), m = new Set(d.packs.flatMap(({ ids: g }) => g));
      let h = [], w = performance.now();
      const k = async () => {
        const g = h;
        h = [], w = performance.now(), await di(d), await nf(c, g);
      }, _ = await of(t, async (g) => {
        for (let x; !g.aborted && (x = u.shift()); ) {
          const S = x.ids.every((R) => m.has(R)) ? null : await N0(c, x);
          S && d.packs.push(await $d(d.folder, n, i, S)), h.push(x.name), o += Nc(x.sizes), a({ done: o }), performance.now() - w > rf && await k();
        }
      });
      if (await k(), _) throw _;
      if (t.aborted) return;
      await Vd(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  nl();
}
async function lf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const q0 = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: zl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(af, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = zl();
    for (const m of await Gd()) m > l && await Jd(m);
    if (nl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await H0(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: m, bytes: h, photos: w } of i) {
      if (m > l || !w.length) continue;
      const { folder: k, packs: _ } = await ui(m, { create: !0 }), g = await tf(k);
      let x = _.filter(({ name: T }) => g.has(T));
      await I0(k, t, m, x) || (x = []);
      const { good: S, missing: R } = Dh(w, x);
      for (const { name: T } of S) g.delete(T);
      await nf(k, g), S.length < _.length && await ef(k, S);
      const C = { folder: k, packs: S }, D = h / w.length;
      d += h, u += D * (w.length - R.length);
      for (const T of Ih(R, Nh(m))) c.push({ size: C, edge: m, list: T, each: D });
    }
    return nl(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (m) => {
      const h = new Set(c.map(({ size: k }) => k)), w = d - u > sf ? await lf() : null;
      try {
        await m();
        let k = performance.now();
        const _ = await of(n, async (g) => {
          for (let x; !g.aborted && (x = c.shift()); ) {
            if (o(), zl() !== l) return void s();
            await B0(x, t, g), u += x.each * x.list.length, g.aborted || r({ done: u }), !(performance.now() - k < rf) && (k = performance.now(), await di(x.size));
          }
        });
        for (const g of h) await di(g).catch(() => {
        });
        if (_) throw _;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, $n = pa ? D0 : q0, Oo = "photos.keep.views", W0 = 3e4, U0 = 5 * 6e4, Y0 = () => "serviceWorker" in navigator && "caches" in window && $n.can();
class Ol extends Error {
}
function K0({ onState: n, onSaid: t, views: a }) {
  const r = { level: $n.level(), offers: null, app: 0, state: "", done: 0, total: 0, closed: $n.goesOn };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1;
  const d = (O) => {
    Object.assign(r, O), n({ ...r });
  }, m = $n.follow ? () => {
  } : d, h = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), w = () => {
    if (h()) throw new Ol();
  }, k = () => navigator.serviceWorker.controller;
  function _() {
    return new Promise((O) => {
      const { port1: L, port2: E } = new MessageChannel();
      L.onmessage = ({ data: F }) => O(F), k().postMessage({ ask: "check", key: !!($n.needsKey && $n.level()) }, [E]);
    });
  }
  async function g() {
    if (!k()) return;
    i = Date.now();
    const O = await _();
    if (t(O), !O.signedOut) {
      if ($n.signedIn?.(O.who), !O.offline)
        return l = O.key ?? null, S(O.mark);
      i = 0, $n.level() && r.state !== "kept" && m({ state: "offline" });
    }
  }
  async function x(O) {
    const L = await fetch("/api/pictures", { signal: O });
    if (!L.ok) throw new Error(`/api/pictures ${L.status}`);
    const E = await L.json(), F = jh(E), H = E.app?.version ?? 0;
    return d({ offers: Fh(F), app: H > $n.app() ? H : 0 }), F;
  }
  function S(O = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: L } = s;
    u = !1;
    const E = () => navigator.locks.request("keep", { signal: L }, () => R(L, O));
    return o = o.then(E).catch((F) => {
      if (L.aborted) return;
      const H = F instanceof Zd;
      u = F instanceof Ol, m({ state: H ? "full" : u ? "wifi" : "offline" }), !H && !u && (c = setTimeout(() => S(O), W0));
    }), o;
  }
  async function R(O, L) {
    if (O.aborted) return;
    const E = $n.level();
    d({ level: E });
    const F = await $n.settle({ signal: O, key: l, read: x, show: m, again: () => S(), wifi: w });
    if (!E || O.aborted) return;
    if (h()) {
      if (F) throw new Ol();
      u = await D(L);
      return;
    }
    const H = () => T(O, L);
    await (F ? F(H) : H());
  }
  const C = (O) => `${O} ${JSON.stringify(a().map((L) => L(null)))}`, D = async (O) => !!O && (localStorage.getItem(Oo) !== C(O) || !await caches.has(Oh(O)));
  async function T(O, L) {
    if (!await D(L)) return;
    localStorage.removeItem(Oo);
    const E = C(L);
    for (const F of a())
      for (let H = null; ; ) {
        w();
        const G = await fetch(F(H), { signal: O, priority: "low", headers: { [Ch]: "1" } });
        if (!G.ok) throw new Error(`the lists ${G.status}`);
        if (H = (await G.json()).next, !H) break;
      }
    localStorage.setItem(Oo, E);
  }
  const z = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > U0) && g();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(O) {
      $n.follow ? $n.follow(d) : d({}), navigator.serviceWorker.addEventListener("message", ({ data: L }) => L.news ? g() : t(L)), document.addEventListener("visibilitychange", z), window.addEventListener("online", z), navigator.connection?.addEventListener?.("change", z), navigator.serviceWorker.addEventListener("controllerchange", () => i && g()), O && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, k() || await new Promise((L) => navigator.serviceWorker.addEventListener("controllerchange", L, { once: !0 })), await g();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : x().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(O) {
      return $n.choose(O), localStorage.removeItem(Oo), d({ level: O }), m({ state: O ? "working" : "" }), k() && O ? g() : S();
    },
    /** After a sign-out that did not go through. */
    resume: g,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && $n.lock?.(), $n.level() > 0 && !!k();
    }
  };
}
const G0 = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/api/people", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ic = "That photo is no longer in the library.", Dc = "The file for that photo is not where it should be.", X0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ic,
  "/api/reveal 404": Ic,
  "/api/reveal 403": Dc,
  "/api/reveal 409": Dc
};
function V0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = G0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: X0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function J0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Z0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = J0 } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var m = Q0(n), h = n.clientWidth / a.width / m, w = n.clientHeight / a.height / m, k = t.left + t.width * u, _ = t.top + t.height * d, g = a.left + a.width * u, x = a.top + a.height * d, S = (k - g) * h, R = (_ - x) * w, C = t.width / a.width, D = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (T, z) => {
      var O = z * S, L = z * R, E = T + z * C, F = T + z * D;
      return `transform: ${c} translate(${O}px, ${L}px) scale(${E}, ${F});`;
    }
  };
}
function Q0(n) {
  if ("currentCSSZoom" in n)
    return (
      /** @type {number} */
      n.currentCSSZoom
    );
  for (var t = n, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
const $0 = 0.92;
async function ew(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * $0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const tw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, nw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, aw = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var rw = /* @__PURE__ */ Vn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), sw = /* @__PURE__ */ Vn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), ow = /* @__PURE__ */ Vn('<path d="M9 5.6v4M9 12.1v.1"></path>'), lw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), iw = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), cw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function uw(n, t) {
  Dt(t, !0);
  let a = re(t, "state", 3, null), r = re(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(t, "pixels", 3, 0), o = re(t, "shown", 3, !1), l = re(t, "corner", 19, () => ({ x: 0, y: 0 })), i = re(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ B(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ B(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var m = cw();
  let h;
  var w = f(m);
  let k;
  var _ = f(w);
  {
    var g = (x) => {
      var S = iw(), R = Xe(S);
      let C;
      var D = v(f(R));
      {
        var T = (oe) => {
          var ce = rw();
          ge(ce, "stroke-dasharray", c);
          let $;
          I(() => $ = Vt(ce, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), b(oe, ce);
        };
        K(D, (oe) => {
          a() !== "failed" && oe(T);
        });
      }
      var z = v(D);
      {
        var O = (oe) => {
          var ce = sw();
          b(oe, ce);
        };
        K(z, (oe) => {
          e(u) && oe(O);
        });
      }
      var L = v(z);
      {
        var E = (oe) => {
          var ce = ow();
          b(oe, ce);
        };
        K(L, (oe) => {
          a() === "failed" && oe(E);
        });
      }
      var F = v(R, 2), H = f(F), G = v(F, 2);
      {
        var U = (oe) => {
          var ce = lw(), $ = f(ce);
          I((ee) => N($, ee), [() => nw(s())]), b(oe, ce);
        };
        K(G, (oe) => {
          a() === "full" && oe(U);
        });
      }
      I(() => {
        C = Ye(R, 0, "svelte-90l7ri", null, C, { spins: a() === "loading" && r() === null }), N(H, e(d));
      }), b(x, S);
    };
    K(_, (x) => {
      o() && x(g);
    });
  }
  Rn(w, (x) => Pn?.(x)), I(() => {
    h = Vt(m, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ye(w, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), b(n, m), jt();
}
function dw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function fw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function vw(n) {
  return { action: "remove", photos: [n.s] };
}
function hw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function gw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const pw = 25;
function jc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = pl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Fc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(pl)));
  const o = (d) => {
    const m = jc(n, t, d).length;
    return m * d + On * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < pw && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = jc(n, t, r), i = (d) => d.reduce((m, h) => m + h, 0) + On * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let h = c;
    return d.map((w) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + m * (r + On)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + On, k;
    });
  });
}
function Bc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function mw(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, ww = 8, _w = 2, bw = 2e-3, yw = 0.01, xw = 33, kw = (n, t, a) => Math.max(ww, _w * t / (Math.max(n.w, n.h, 1) * a)), Sw = 2.5, Mw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? xw : 1) * (a && Math.abs(n) < 50 ? yw : bw));
function Hc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function lo(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Hc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Hc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Ew(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return lo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Tw = 8, Aw = 300, Rw = 40, Pw = 60;
function zw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [_, g] = [...s.values()];
    return g ? { x: (_.x + g.x) / 2, y: (_.y + g.y) / 2, gap: Math.max(1, Math.hypot(_.x - g.x, _.y - g.y)) } : _ && { ..._, gap: 0 };
  }
  function m({ pointerId: _, clientX: g, clientY: x, timeStamp: S }) {
    s.set(_, { x: g, y: x }), i = s.size > 1, l = { x: g, y: x }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: _, clientX: g, clientY: x, timeStamp: S }) {
    if (!s.has(_)) return;
    if (s.set(_, { x: g, y: x }), !i) {
      if (Math.hypot(g - l.x, x - l.y) < Tw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const R = d(), [C, D] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, C, D);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + C / T * 0.7, y: c.y * 0.3 + D / T * 0.7, at: S }, t(C, D);
    }
    o = R;
  }
  function w({ pointerId: _, clientX: g, clientY: x, timeStamp: S }) {
    if (!s.delete(_)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < Pw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && S - u.at < Aw && Math.hypot(g - u.x, x - u.y) < Rw;
    u = R ? null : { x: g, y: x, at: S }, r({ x: g, y: x }, R);
  }
  function k({ pointerId: _ }) {
    s.delete(_), i = !0, o = d();
  }
  return { down: m, move: h, up: w, cancel: k, moved: () => i };
}
const Cl = (n) => {
  var t = Ow();
  b(n, t);
};
var Ow = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Cw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Lw = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Nw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Iw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Dw = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), jw = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Fw = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Bw = /* @__PURE__ */ M("<div><!> <!></div>"), Hw = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), qw = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Ww = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Uw = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Yw = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), Kw = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Gw = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Xw(n, t) {
  Dt(t, !0);
  const a = (ae, ze = $t, qe = $t, Et = $t) => {
    var It = Lw(), Xt = Xe(It), dn = v(Xt, 2);
    let Dn;
    var or = v(dn, 2);
    {
      var Xr = (fa) => {
        var vn = Cw();
        I(() => ge(vn, "src", e(Ve))), Ot("load", vn, (xn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            xn.currentTarget
          );
          jn.classList.add("loaded"), p(Q, Math.max(jn.naturalWidth, jn.naturalHeight), !0), p(me, tw(jn.naturalWidth, jn.naturalHeight, bd));
        }), Ot("error", vn, Be), b(fa, vn);
      };
      K(or, (fa) => {
        ze().id === e(ie) && e(Ve) && e($e) === e(ie) && fa(Xr);
      });
    }
    I(
      (fa, vn, xn) => {
        ge(Xt, "src", fa), ge(Xt, "decoding", gn && !Et() ? "async" : "sync"), ge(dn, "src", vn), ge(dn, "decoding", e(W) >= 0 ? "sync" : "async"), Dn = Ye(dn, 1, "svelte-5g1i2z", null, Dn, xn);
      },
      [
        () => Es(ze().s),
        () => Jo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(oe).has(ze().id) })
      ]
    ), Ot("load", dn, () => p(oe, new Set(e(oe)).add(ze().id), !0)), b(ae, It);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), m = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), w = re(t, "back", 3, !1), k = re(t, "forward", 3, !1), _ = re(t, "onstep", 3, () => {
  }), g = re(t, "onreveal", 3, null), x = re(t, "ontakeout", 3, null), S = re(t, "seeingOut", 3, !1), R = re(t, "onclose", 3, () => {
  }), C = /* @__PURE__ */ V(Ut(document.documentElement.clientWidth)), D = /* @__PURE__ */ V(Ut(document.documentElement.clientHeight));
  const T = 84, z = 44, O = /* @__PURE__ */ B(() => e(C) < 640), L = /* @__PURE__ */ B(() => e(O) ? 64 : 28), E = /* @__PURE__ */ B(() => e(O) ? 12 : 72), F = /* @__PURE__ */ B(() => r().length > 1), H = /* @__PURE__ */ B(() => e(F) ? `${r().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ B(() => r().findIndex((ae) => ae.id === s()));
  let U = /* @__PURE__ */ V(null), oe = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set()));
  const ce = /* @__PURE__ */ B(() => Math.max(0, e(C) - e(E) * 2)), $ = /* @__PURE__ */ B(() => Math.max(0, e(D) - e(L) - T)), ee = /* @__PURE__ */ B(() => Fc(r(), e(ce), e($)));
  let ue = /* @__PURE__ */ V(null);
  const W = /* @__PURE__ */ B(() => mw(r(), e(ue))), Y = /* @__PURE__ */ B(() => e(ee).map((ae, ze) => ze === e(W) ? Fc([r()[ze]], e(ce), e($))[0] : ae)), ne = /* @__PURE__ */ B(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ B(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(G))]), fe = 200, Se = 500, ve = /* @__PURE__ */ B(() => e(F) ? e(W) : 0);
  let he = /* @__PURE__ */ V($r), ye = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), We = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Q = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), _e = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ie = /* @__PURE__ */ V(null), me = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ V(null), $e = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ke = /* @__PURE__ */ B(() => ({ w: e(C), h: e(D) })), Ce = (ae) => ({
    ...e(Y)[ae],
    x: e(Y)[ae].x + e(E),
    y: e(Y)[ae].y + e(L)
  });
  function Qe(ae) {
    e(ve) < 0 || e(Wt) || (ae.preventDefault(), !e(_e) && (Ge(), At(), Ee(Mw(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Ee(ae, ze) {
    const qe = Ce(e(ve)), Et = kw(qe, e(Le) === e(ie) ? e(Q) : 0, devicePixelRatio);
    p(he, Ew(e(he), ae, ze, qe, e(Ke), Et)), e(Le) === e(ie) && e(me).state === "failed" && performance.now() - xe > vt && yi(J);
  }
  const Je = 300, ot = 300;
  let yt = 1, Ie = null, Ze = !1, pe = 0, be = 0, Te = 0, je = !1, at = !1, pt = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const Rt = zw({
    onpinch(ae, ze, qe, Et) {
      if (e(Wt) || e(ye) > 1.01) return;
      if (e(ve) >= 0) {
        const dn = Ce(e(ve)), Dn = Ie && {
          x: dn.x + dn.w / 2 + e(he).x + Ie.x * dn.w * e(he).scale,
          y: dn.y + dn.h / 2 + e(he).y + Ie.y * dn.h * e(he).scale
        };
        Ee(ae, Dn ?? ze), p(he, lo(e(he), qe, Et, dn, e(Ke)));
        return;
      }
      if (yt *= ae, yt < 1.06) return;
      const It = ut(ze), Xt = Ce(It);
      Ie = {
        x: (ze.x - Xt.x) / Xt.w - 0.5,
        y: (ze.y - Xt.y) / Xt.h - 0.5
      }, it(It, !1);
    },
    onpan(ae, ze) {
      e(ve) >= 0 && e(ye) <= 1.01 && p(he, lo(e(he), ae, ze, Ce(e(ve)), e(Ke)));
    },
    onthrow(ae, ze) {
      if (e(ve) < 0 || e(he).scale <= 1 || Nt()) return;
      let qe = performance.now();
      const Et = (It) => {
        const Xt = Math.min(Math.max(It - qe, 0), 32);
        if (qe = It, Te = 0, e(ve) < 0 || e(Wt)) return;
        const dn = e(he);
        if (p(he, lo(e(he), ae * Xt, ze * Xt, Ce(e(ve)), e(Ke))), Xt && e(
          he
          // at its edge
        ).x === dn.x && e(he).y === dn.y) return;
        const Dn = Math.exp(-Xt / ot);
        [ae, ze] = [ae * Dn, ze * Dn], Math.hypot(ae, ze) > 0.03 && (Te = requestAnimationFrame(Et));
      };
      Te = requestAnimationFrame(Et);
    },
    ontap(ae, ze) {
      if (Ze) return Zt();
      !ze || e(ve) < 0 || e(Wt) || e(ye) > 1.01 || (pe = performance.now() + Je, Ge(), p(pt, !Nt()), e(he).scale > 1 ? p(he, $r) : Ee(Sw, ae));
    }
  });
  function le() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(be);
  }
  function te(ae) {
    ae.target.closest(".lane, .actions, .tools") || (je = Te !== 0, le(), p(pt, !1), yt = 1, Ie = null, Ze = !ae.target.closest(".frame"), Rt.down(ae));
  }
  function Ae(ae) {
    if (ae.pointerType !== "touch") return He();
    Rt.up(ae), (Rt.moved() || je) && (pe = performance.now() + Je);
  }
  function De(ae, ze) {
    performance.now() < pe || (ae !== e(W) ? it(ae, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(W) >= 0 && !e(Wt) && tt(), Je)) : tt());
  }
  function ct(ae) {
    e(he).scale <= 1 || p(_e, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function xt(ae) {
    if (!e(_e)) return;
    const [ze, qe] = [ae.clientX - e(_e).x, ae.clientY - e(_e).y];
    !e(_e).gone && Math.hypot(ze, qe) < 4 || (p(he, lo(e(he), ze, qe, Ce(e(ve)), e(Ke))), p(_e, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(_e)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    p(_e, null);
  }
  const Le = /* @__PURE__ */ B(() => r()[e(ve)]?.id);
  zt(() => {
    e(Le), p(he, $r), p(_e, null), p(pt, !1), le(), pn(() => e(me).state) === "loading" && p(ie, null);
  });
  function ut({ x: ae, y: ze }) {
    const qe = (Et) => {
      const It = Ce(Et);
      return Math.hypot(It.x + It.w / 2 - ae, It.y + It.h / 2 - ze);
    };
    return r().reduce((Et, It, Xt) => qe(Xt) < qe(Et) ? Xt : Et, 0);
  }
  const mt = () => !gn || aw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Mt = /* @__PURE__ */ B(() => {
    const ae = e(he).scale * e(ye);
    if (e(Wt) || ae <= 1.01 && (e(ve) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(We), Et = window.visualViewport, It = e(ve) < 0 ? ut({ x: ze + Et.width / 2, y: qe + Et.height / 2 }) : e(ve);
    return e(Y)[It] && Hh(Math.max(e(Y)[It].w, e(Y)[It].h) * devicePixelRatio * ae) ? r()[It].id : null;
  });
  zt(() => {
    const ae = e(Mt) ?? (e(ve) >= 0 && !e(Wt) && mt() ? e(Le) : null);
    if (!ae) return;
    const ze = setTimeout(() => p(ie, ae, !0), e(Mt) ? fe : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(Mt) && p($e, e(Mt), !0);
  });
  const vt = 1e3;
  let J = /* @__PURE__ */ V(0), xe = 0;
  function Be() {
    xe = performance.now(), p(me, { state: "failed" });
  }
  zt(() => {
    e(J);
    const ae = e(ie), ze = pn(() => r().find((It) => It.id === ae)?.s);
    if (p(Q, 0), p(me, { state: null }), !ze) return;
    const qe = new AbortController();
    let Et = null;
    return p(me, { state: "loading", share: null }), ew(qh(ze), (It) => !qe.signal.aborted && p(me, { state: "loading", share: It }), qe.signal).then((It) => {
      qe.signal.aborted || (It ? p(Ve, Et = URL.createObjectURL(It), !0) : p(me, { state: "most" }));
    }).catch(() => qe.signal.aborted || Be()), () => {
      qe.abort(), p(Ve, null), Et && URL.revokeObjectURL(Et);
    };
  }), wn(() => {
    const ae = window.visualViewport, ze = () => {
      e(ye) !== ae.scale && At(), p(ye, ae.scale, !0), p(We, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ae.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ae.removeEventListener(qe, ze);
    };
  });
  function et(ae, ze, qe) {
    const Et = ae.id === s() || qe === e(W) ? o() : l().get(ae.id);
    return Et ? Bc(
      {
        x: Et.left - e(E),
        y: Et.top - e(_t) - e(L),
        w: Et.width,
        h: Et.height
      },
      ze
    ) : null;
  }
  let wt = window.scrollY, _t = /* @__PURE__ */ V(0);
  zt(() => {
    o(), wt = window.scrollY;
  });
  let lt = /* @__PURE__ */ V(null);
  const Tt = /* @__PURE__ */ B(() => e(Z)?.id);
  zt(() => {
    const ae = e(Tt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Et = await i()(ae);
        ze && p(lt, Et, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Ne = 220, gt = 110, Nt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ V(null), kt = null, ke = 0;
  const Oe = (ae) => e(U)?.querySelectorAll(".frame")[ae];
  function Ge() {
    kt?.cancel(), kt = null, p(Pt, null);
  }
  async function Pe(ae, ze) {
    const qe = e(U).querySelector(".frames").getBoundingClientRect(), Et = Oe(ae).getBoundingClientRect();
    if (Ge(), p(ue, ze, !0), Nt() || (p(Pt, r()[ae].id, !0), await Nr(), !e(
      U
      // closed meanwhile
    ))) return;
    const It = {
      x: Et.left - qe.left,
      y: Et.top - qe.top,
      w: Et.width,
      h: Et.height
    }, Xt = Oe(ae)?.animate({ transform: [Bc(It, e(Y)[ae]) ?? "none", "none"] }, {
      duration: Ne,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Ge();
    kt = Xt, Xt.onfinish = () => kt === Xt && Ge();
  }
  let rt = !1;
  function it(ae, ze) {
    e(Wt) || (rt = ze, Pe(ae, { id: r()[ae].id, at: ae }), e(U).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ae = e(W);
    p(he, $r), await Pe(ae, null), rt && e(U) && Oe(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function bt(ae) {
    const ze = e(W) + ae;
    ze < 0 || ze >= r().length || (Ge(), p(ue, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(W), r().length < 2 && p(ue, null), Nr().then(() => {
      document.activeElement === document.body && e(U)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Ft = /* @__PURE__ */ V(!1), ht = 0;
  function At() {
    p(Ft, !1), clearTimeout(ht), ht = setTimeout(() => p(Ft, !0), Bt);
  }
  const Ht = 220;
  let Wt = /* @__PURE__ */ V(!1), kn = 0;
  const _n = 2400, Jn = /* @__PURE__ */ B(() => e(me).state !== null && e(me).state !== "loading");
  let In = /* @__PURE__ */ V(!1);
  zt(() => {
    if (!e(Jn)) return;
    p(In, !0);
    const ae = setTimeout(() => p(In, !1), _n);
    return () => {
      clearTimeout(ae), p(In, !1);
    };
  });
  const Jt = /* @__PURE__ */ B(() => e(me).state !== null && e(he).scale * e(ye) > 1.01 && !e(Wt) && (e(ve) < 0 || e(Le) === e(ie)) && (!e(Jn) || e(In) || !e(Ft)));
  function Zt() {
    e(Wt) || (Ge(), p(he, $r), p(_t, window.scrollY - wt), p(Wt, !0), kn = setTimeout(R(), Ht));
  }
  function Sn(ae, ze = !1) {
    if (e(Wt)) return;
    if (e(W) < 0) {
      _()(ae, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ke < gt || (ke = qe, bt(ae));
  }
  function Wa(ae) {
    const ze = [...e(U).querySelectorAll("button:not(:disabled)")].filter((It) => It.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Et = qe >= 0 || document.activeElement === e(U);
    (ae.shiftKey ? qe > 0 : Et && qe < ze.length - 1) || (ae.preventDefault(), ze.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function un(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        Wa(ae);
        return;
      }
      if (ae.key === "Escape") {
        e(he).scale > 1 ? p(he, $r) : e(W) >= 0 && !e(Wt) ? tt() : Zt();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(U)) {
        if (ae.preventDefault(), ae.repeat || !e(F)) return;
        e(W) >= 0 ? tt() : it(Math.max(0, e(G)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), Sn(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function en(ae) {
    if (!(ae.button !== 0 || !e(U).contains(ae.target))) {
      if (at = ae.pointerType === "touch", at) return te(ae);
      ae.target.closest(".frame.near") && ct(ae), ae.target.closest(".frame, .lane, .actions") || Zt();
    }
  }
  wn(() => po(Zt)), zt(() => e(W) >= 0 ? po(() => !e(Wt) && tt()) : void 0), wn(() => (e(U)?.focus(), At(), () => {
    kt?.cancel(), le(), clearTimeout(ht), clearTimeout(kn);
  }));
  var tn = Gw();
  Ot("keydown", mn, un), Ot("pointerdown", mn, en), Ot("pointermove", mn, (ae) => (At(), ae.pointerType === "touch" ? Rt.move(ae) : xt(ae))), Ot("pointerup", mn, Ae), Ot("pointercancel", mn, (ae) => (Rt.cancel(ae), He()));
  let na, aa;
  var bn = f(tn);
  let ca, ar;
  St(bn, 31, r, (ae) => ae.id, (ae, ze, qe) => {
    var Et = Bw();
    let It, Xt;
    var dn = f(Et);
    {
      var Dn = (vn) => {
        var xn = Nw(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => e(qe) === e(G)), I(() => ge(xn, "aria-label", e(qe) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(G) ? ", the cover" : ""}`)), X("click", xn, (lr) => De(e(qe), lr)), b(vn, xn);
      }, or = (vn) => {
        var xn = Iw(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => !0), b(vn, xn);
      };
      K(dn, (vn) => {
        e(F) ? vn(Dn) : vn(or, -1);
      });
    }
    var Xr = v(dn, 2);
    {
      var fa = (vn) => {
        var xn = Fw();
        let jn;
        var lr = f(xn);
        {
          var Vr = (Ma) => {
            var y = Dw(), A = f(y);
            Cl(A), b(Ma, y);
          }, Ks = (Ma) => {
            var y = jw(), A = f(y);
            Cl(A), X("click", y, () => d()("cover", e(ze))), b(Ma, y);
          };
          K(lr, (Ma) => {
            e(qe) === e(G) ? Ma(Vr) : Ma(Ks, -1);
          });
        }
        var Er = v(lr, 2);
        I(() => jn = Ye(xn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(Y)[e(qe)].w < 264,
          tiny: e(Y)[e(qe)].w < 130
        })), X("click", Er, () => d()("remove", e(ze))), b(vn, xn);
      };
      K(Xr, (vn) => {
        e(F) && u() && vn(fa);
      });
    }
    I(
      (vn, xn) => {
        It = Ye(Et, 1, "frame svelte-5g1i2z", null, It, vn), Xt = Vt(Et, "", Xt, xn);
      },
      [
        () => ({
          cover: e(qe) === e(G),
          large: e(qe) === e(W),
          top: e(ze).id === e(Pt),
          near: e(qe) === e(ve) && e(he).scale > 1,
          eased: e(qe) === e(ve) && e(pt),
          held: e(qe) === e(ve) && e(_e) !== null,
          flies: e(qe) === e(G) || l().has(e(ze).id) || e(Wt) && e(qe) === e(W)
        }),
        () => ({
          left: `${e(Y)[e(qe)].x ?? ""}px`,
          top: `${e(Y)[e(qe)].y ?? ""}px`,
          width: `${e(Y)[e(qe)].w ?? ""}px`,
          height: `${e(Y)[e(qe)].h ?? ""}px`,
          "--flight": et(e(ze), e(Y)[e(qe)], e(qe)),
          scale: e(qe) === e(ve) && e(he).scale > 1 ? e(he).scale : null,
          translate: e(qe) === e(ve) && e(he).scale > 1 ? `${e(he).x}px ${e(he).y}px` : null
        })
      ]
    ), Vv(Et, () => Z0, () => ({ duration: e(W) >= 0 || Nt() ? 0 : 220 })), b(ae, Et);
  });
  var Kn = v(bn, 2);
  let Fe;
  var wa = f(Kn);
  {
    var jr = (ae) => {
      var ze = Hw(), qe = f(ze);
      I(() => N(qe, e(ne))), b(ae, ze);
    };
    K(wa, (ae) => {
      e(F) && ae(jr);
    });
  }
  var Fr = v(wa, 2), kr = f(Fr), ua = v(Fr, 2);
  {
    var Br = (ae) => {
      var ze = qw(), qe = Xe(ze);
      let Et;
      var It = f(qe);
      Cl(It);
      var Xt = v(It, 1, !0), dn = v(qe, 2), Dn = f(dn);
      I(() => {
        Et = Ye(qe, 1, "crown svelte-5g1i2z", null, Et, { on: e(W) === e(G) }), ge(qe, "aria-disabled", e(W) === e(G)), N(Xt, e(W) === e(G) ? "Cover" : "Make cover"), N(Dn, e(O) ? "Take out" : "Take out of stack");
      }), X("click", qe, () => e(W) !== e(G) && d()("cover", e(Z))), X("click", dn, () => d()("remove", e(Z))), b(ae, ze);
    }, Sr = (ae) => {
      var ze = Ww(), qe = v(f(ze)), Et = f(qe);
      I(
        (It) => {
          ze.disabled = !e(lt)?.day, N(Et, It);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), X("click", ze, () => c()(s())), b(ae, ze);
    };
    K(ua, (ae) => {
      e(W) >= 0 && u() ? ae(Br) : c() && ae(Sr, 1);
    });
  }
  var rr = v(ua, 2);
  {
    var ms = (ae) => {
      var ze = Uw();
      I(() => ge(ze, "title", e(F) && e(W) < 0 ? "Show the cover in its folder" : null)), X("click", ze, () => g()(e(Z))), b(ae, ze);
    };
    K(rr, (ae) => {
      g() && !(e(O) && e(W) >= 0) && ae(ms);
    });
  }
  var Hr = v(rr, 2);
  {
    var qr = (ae) => {
      var ze = Yw(), qe = f(ze);
      I(() => N(qe, S() ? "Put back" : "Take out")), X("click", ze, () => x()(e(Z))), b(ae, ze);
    };
    K(Hr, (ae) => {
      x() && (!e(F) || e(W) >= 0) && ae(qr);
    });
  }
  var sr = v(Hr, 2);
  {
    var Wr = (ae) => {
      var ze = Kw(), qe = f(ze);
      I(() => N(qe, e(F) ? "Reset stack" : "Put back in stack")), X("click", ze, () => d()("reset")), b(ae, ze);
    }, Ys = /* @__PURE__ */ B(() => e(W) < 0 && u() && (e(F) || gw(u())));
    K(sr, (ae) => {
      e(Ys) && ae(Wr);
    });
  }
  Rn(Kn, (ae) => Pn?.(ae));
  var Ur = v(Kn, 2);
  uw(Ur, ih(() => e(me), {
    get shown() {
      return e(Jt);
    },
    get corner() {
      return e(We);
    },
    get pinch() {
      return e(ye);
    }
  }));
  var Ua = v(Ur, 2);
  let Sa, Yr;
  var da = f(Ua);
  Rn(da, (ae) => Pn?.(ae));
  var Mr = v(Ua, 2);
  let Kr, Gr;
  var nn = f(Mr);
  Rn(nn, (ae) => Pn?.(ae));
  var Na = v(Mr, 2);
  let Zn;
  var Ya = f(Na);
  Rn(Ya, (ae) => Pn?.(ae)), Yn(tn, (ae) => p(U, ae), () => e(U)), I(
    (ae) => {
      na = Ye(tn, 1, "glass pane svelte-5g1i2z", null, na, {
        resting: e(Ft),
        leaving: e(Wt),
        still: h(),
        fixing: m()
      }), ge(tn, "aria-label", e(H)), aa = Vt(tn, "", aa, {
        "--leave": "220ms",
        "touch-action": e(ye) > 1.01 ? "auto" : "none"
      }), ca = Ye(bn, 1, "frames svelte-5g1i2z", null, ca, { one: e(W) >= 0, moving: e(Pt) !== null }), ar = Vt(bn, "", ar, { inset: `${e(L) ?? ""}px ${e(E) ?? ""}px 84px` }), Fe = Ye(Kn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(O) }), N(kr, ae), Sa = Ye(Ua, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(O) }), Yr = Vt(Ua, "", Yr, {
        width: "44px",
        left: `${(e(O) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(da, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(da, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), da.disabled = e(W) >= 0 ? e(W) === 0 : !w(), Kr = Ye(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(O) }), Gr = Vt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(O) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(nn, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(nn, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !k(), Zn = Vt(Na, "", Zn, {
        width: "44px",
        right: `${(e(O) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(Ya, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? mr(e(lt).day, e(O) ? "short" : "long") : ""
    ]
  ), Ot("wheel", tn, Qe), X("click", da, () => Sn(-1)), X("click", nn, () => Sn(1)), X("click", Ya, Zt), Ir(tn, "clientWidth", (ae) => p(C, ae)), Ir(tn, "clientHeight", (ae) => p(D, ae)), b(n, tn), jt();
}
qt(["click"]);
var Vw = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), Jw = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Zw = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Qw = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function $w(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    p(r, !0), p(s, null);
    try {
      p(a, await Yt.probe(), !0);
    } catch (h) {
      p(s, String(h), !0);
    } finally {
      p(r, !1);
    }
  }
  var l = Qw(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = Vw(), k = f(w);
      I(() => N(k, e(s))), b(h, w);
    }, m = (h) => {
      var w = ea(), k = Xe(w);
      {
        var _ = (x) => {
          var S = Jw(), R = f(S);
          I(
            (C) => N(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${C ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), b(x, S);
        }, g = (x) => {
          var S = Zw(), R = f(S), C = f(R), D = v(R, 2), T = f(D);
          I(
            (z) => {
              N(C, z), N(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), b(x, S);
        };
        K(k, (x) => {
          e(a).worklist === 0 ? x(_) : x(g, -1);
        });
      }
      b(h, w);
    };
    K(u, (h) => {
      e(s) ? h(d) : e(a) && h(m, 1);
    });
  }
  I(() => {
    i.disabled = e(r), N(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), b(n, l), jt();
}
qt(["click"]);
var e_ = /* @__PURE__ */ M("<button> </button>"), t_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), n_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), a_ = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), r_ = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), s_ = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), o_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), l_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), i_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), c_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function u_(n, t) {
  Dt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ B(() => e(r)?.state === "running"), u = /* @__PURE__ */ B(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const Z = await Yt.rebuildStatus();
      p(r, Z, !0), p(o, null), Z.state === "done" && Z.started_at !== e(i) && (p(i, Z.started_at, !0), t.oncomplete?.());
    } catch (Z) {
      p(o, String(Z), !0);
    }
  }
  wn(() => {
    m();
  }), zt(() => {
    if (!e(c)) return;
    const Z = setInterval(m, 700);
    return () => clearInterval(Z);
  });
  async function h() {
    p(s, !0), p(o, null);
    try {
      p(r, await Yt.rebuild(), !0);
    } catch (Z) {
      p(o, String(Z), !0);
    }
  }
  var w = c_(), k = Xe(w), _ = f(k), g = f(_), x = v(_, 2);
  {
    var S = (Z) => {
      var fe = e_();
      let Se;
      var ve = f(fe);
      I(() => {
        Se = Ye(fe, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), N(ve, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", fe, () => p(s, !0)), b(Z, fe);
    };
    K(x, (Z) => {
      e(r) && e(r).state !== "idle" && Z(S);
    });
  }
  var R = v(k, 2), C = f(R), D = f(C), T = f(D), z = v(D, 2);
  {
    var O = (Z) => {
      var fe = t_(), Se = f(fe);
      I(() => N(Se, e(o))), b(Z, fe);
    };
    K(z, (Z) => {
      e(o) && Z(O);
    });
  }
  var L = v(z, 2), E = f(L);
  {
    var F = (Z) => {
      var fe = fn();
      I(() => N(fe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), b(Z, fe);
    }, H = (Z) => {
      var fe = fn("The grid now matches your rules.");
      b(Z, fe);
    }, G = (Z) => {
      var fe = fn("This can take a few minutes. You can close this and it carries on.");
      b(Z, fe);
    };
    K(E, (Z) => {
      e(r)?.state === "failed" ? Z(F) : e(r)?.state === "done" ? Z(H, 1) : e(c) && Z(G, 2);
    });
  }
  var U = v(L, 2);
  {
    var oe = (Z) => {
      var fe = n_(), Se = f(fe);
      I(() => N(Se, e(r).error)), b(Z, fe);
    };
    K(U, (Z) => {
      e(r)?.state === "failed" && Z(oe);
    });
  }
  var ce = v(U, 2);
  St(ce, 21, () => e(r)?.steps ?? [], ja, (Z, fe) => {
    var Se = l_(), ve = f(Se), he = f(ve), ye = f(he);
    {
      var We = (Je) => {
        var ot = a_();
        b(Je, ot);
      }, Q = (Je) => {
        var ot = r_();
        b(Je, ot);
      }, _e = (Je) => {
        var ot = s_();
        I(() => ge(ot, "r", e(fe).state === "running" ? 4 : 2)), b(Je, ot);
      };
      K(ye, (Je) => {
        e(fe).state === "done" ? Je(We) : e(fe).state === "failed" ? Je(Q, 1) : Je(_e, -1);
      });
    }
    var ie = v(ve, 2), me = f(ie), Ve = v(me), $e = f(Ve), Ke = v(ie, 2), Ce = f(Ke), Qe = v(Ke, 2);
    {
      var Ee = (Je) => {
        var ot = o_(), yt = v(f(ot), 2), Ie = f(yt);
        I(
          (Ze) => {
            ot.open = e(fe).state === "failed", N(Ie, Ze);
          },
          [() => e(fe).log.join(`
`)]
        ), b(Je, ot);
      };
      K(Qe, (Je) => {
        e(fe).log.length && Je(Ee);
      });
    }
    I(() => {
      Ye(Se, 1, dl(e(fe).state), "svelte-1xjbga"), N(me, a[e(fe).name] ?? e(fe).name), N($e, `, ${e(fe).state ?? ""}`), N(Ce, e(fe).seconds === null ? "" : e(fe).seconds + " s");
    }), b(Z, Se);
  });
  var $ = v(ce, 2);
  {
    var ee = (Z) => {
      var fe = i_(), Se = v(f(fe), 6), ve = f(Se);
      I(() => N(ve, `python -m photolib.restore_state ${e(u) ?? ""}`)), b(Z, fe);
    };
    K($, (Z) => {
      e(u) && Z(ee);
    });
  }
  var ue = v($, 2), W = f(ue), Y = f(W), ne = v(W, 2);
  cl(ne, !0), Yn(R, (Z) => p(l, Z), () => e(l)), I(() => {
    _.disabled = e(c), N(g, e(c) ? "Applying…" : "Apply to grid"), N(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", _, h), Ot("close", R, () => p(s, !1)), X("click", R, (Z) => Z.target === e(l) && p(s, !1)), X("click", ne, () => p(s, !1)), b(n, w), jt();
}
qt(["click"]);
var d_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), qc = /* @__PURE__ */ M("<option> </option>"), f_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), v_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function h_(n, t) {
  Dt(t, !0);
  let a = re(t, "candidate", 3, null), r = re(t, "saving", 3, !1), s = re(t, "counts", 3, null), o = re(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ B(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ B(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ B(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const C = s().candidate_excluded_paths - s().excluded_paths, D = ta(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!C) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(C))} ${Math.abs(C) === 1 ? "file" : "files"} (${D})`;
    return C > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function _(C, D) {
    const T = { ...a(), [C]: D };
    if (C === "column") {
      const z = i[D] ?? ["="];
      z.includes(T.op) || (T.op = z[0]), T.value = d.has(D) ? 0 : "";
    }
    C === "op" && D === "is null" && (T.value = null), C === "value" && d.has(T.column) && (T.value = Number(D) || 0), t.onedit(T);
  }
  var g = ea(), x = Xe(g);
  {
    var S = (C) => {
      var D = d_(), T = f(D), z = f(T), O = v(T, 2);
      I((L) => N(z, `Showing ${L ?? ""}.`), [() => $o(a()).toLowerCase()]), X("click", O, function(...L) {
        t.onclear?.apply(this, L);
      }), b(C, D);
    }, R = (C) => {
      var D = v_(), T = f(D), z = f(T), O = f(z);
      O.value = O.__value = "exclude";
      var L = v(O);
      L.value = L.__value = "include";
      var E;
      Po(z);
      var F = v(z, 2);
      St(F, 21, () => l, ja, (Q, _e) => {
        var ie = qc(), me = f(ie), Ve = {};
        I(() => {
          N(me, c[e(_e)]), Ve !== (Ve = e(_e)) && (ie.value = (ie.__value = e(_e)) ?? "");
        }), b(Q, ie);
      });
      var H;
      Po(F);
      var G = v(F, 2);
      St(G, 21, () => e(m), ja, (Q, _e) => {
        var ie = qc(), me = f(ie), Ve = {};
        I(() => {
          N(me, u[e(_e)]), Ve !== (Ve = e(_e)) && (ie.value = (ie.__value = e(_e)) ?? "");
        }), b(Q, ie);
      });
      var U;
      Po(G);
      var oe = v(G, 2);
      {
        var ce = (Q) => {
          var _e = f_();
          I(() => hr(_e, a().value ?? "")), X("input", _e, (ie) => _("value", ie.currentTarget.value)), b(Q, _e);
        };
        K(oe, (Q) => {
          e(h) && Q(ce);
        });
      }
      var $ = v(oe, 2), ee = f($);
      ee.value = ee.__value = "end";
      var ue = v(ee);
      ue.value = ue.__value = "0";
      var W;
      Po($);
      var Y = v(T, 2), ne = f(Y), Z = f(ne), fe = f(Z), Se = v(Z, 2), ve = f(Se), he = v(ne, 2), ye = f(he), We = v(he, 2);
      I(
        (Q, _e, ie) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", ro(z, a().decision ?? "exclude")), H !== (H = a().column) && (F.value = (F.__value = a().column) ?? "", ro(F, a().column)), U !== (U = a().op) && (G.value = (G.__value = a().op) ?? "", ro(G, a().op)), W !== (W = Q) && ($.value = ($.__value = Q) ?? "", ro($, Q)), N(fe, e(k)), ge(Se, "title", _e), N(ve, ie), he.disabled = r(), N(ye, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => $p(a()),
          () => $o(a())
        ]
      ), X("change", z, (Q) => _("decision", Q.currentTarget.value)), X("change", F, (Q) => _("column", Q.currentTarget.value)), X("change", G, (Q) => _("op", Q.currentTarget.value)), X("change", $, (Q) => _("at", Q.currentTarget.value)), X("click", he, function(...Q) {
        t.onconfirm?.apply(this, Q);
      }), X("click", We, function(...Q) {
        t.onclear?.apply(this, Q);
      }), b(C, D);
    };
    K(x, (C) => {
      a() && t.screen.rule === !1 ? C(S) : a() && C(R, 1);
    });
  }
  b(n, g), jt();
}
qt(["click", "change", "input"]);
var g_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), p_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), m_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), w_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function __(n, t) {
  Dt(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = w_(), l = f(o), i = v(f(l));
  {
    var c = (_) => {
      var g = g_(), x = f(g);
      I(() => N(x, a().length)), b(_, g);
    };
    K(i, (_) => {
      a().length && _(c);
    });
  }
  var u = v(l, 2), d = f(u), m = v(u, 2), h = f(m);
  St(h, 19, a, (_) => _.id, (_, g, x) => {
    var S = p_(), R = f(S), C = f(R), D = v(R, 2), T = f(D), z = v(D, 2);
    let O;
    var L = f(z), E = v(z, 2), F = f(E), H = v(E, 2), G = f(H), U = v(G, 2), oe = v(U, 2);
    I(
      (ce, $, ee) => {
        N(C, e(x) + 1), ge(D, "title", e(g).predicate), N(T, ce), O = Ye(z, 1, "dec svelte-aof9c2", null, O, { exclude: e(g).decision === "exclude" }), N(L, e(g).decision === "exclude" ? "Exclude" : "Keep"), N(F, `${$ ?? ""} files · ${ee ?? ""}`), G.disabled = s() || e(x) === 0, ge(G, "aria-label", `Move rule ${e(x) + 1} up`), U.disabled = s() || e(x) === a().length - 1, ge(U, "aria-label", `Move rule ${e(x) + 1} down`), oe.disabled = s(), ge(oe, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => $o(e(g).term),
        () => ft(e(g).paths),
        () => ta(e(g).bytes)
      ]
    ), X("click", G, () => t.onmove(e(g), e(x) - 1)), X("click", U, () => t.onmove(e(g), e(x) + 1)), X("click", oe, () => t.ondelete(e(g))), b(_, S);
  });
  var w = v(h, 2);
  {
    var k = (_) => {
      var g = m_(), x = v(f(g), 6), S = f(x);
      I((R, C) => N(S, `${R ?? ""} files · ${C ?? ""}`), [
        () => ft(r().paths),
        () => ta(r().bytes)
      ]), b(_, g);
    };
    K(w, (_) => {
      r() && _(k);
    });
  }
  I(() => N(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), b(n, o), jt();
}
qt(["click"]);
function al(n) {
  return n.k ?? n.s;
}
function ys(n) {
  const t = n.m ?? [n];
  return {
    key: al(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function b_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || y_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function y_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Wc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Ll(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function x_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function k_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${cf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function cf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function S_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return k_(n) + `
` + a;
}
function M_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Wn(n[u.from]) !== Wn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, m, h, w = null, k = !1, _ = Us) {
      (!(d === r && m === s && w === o && k === l && _ === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = m, o = w, l = k, i = _), n = u, !(r <= 0) && (a = qo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Gn(t, u, u);
      if (!d) return;
      const m = t[d[0]];
      return c(m) ? null : Dr(n, m.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[uf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Gn(t, u, u);
      if (!d) return -1;
      const m = t[d[0]];
      return (m.top < u ? t[d[0] + 1] ?? m : m).from;
    },
    step: (u, d, m, h) => E_({ rows: t, items: n, width: r, look: s }, u, d, m, h)
  };
}
function uf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function E_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = uf(n, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, g(n[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, g(n[d].top + l));
  else return null;
  const h = wr(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (m < 0 || m >= n.length) return { at: s, goal: w };
  const k = (x) => Math.max(x.x - w, w - x.x - x.w, 0);
  return { at: wr(n[m], t, a, r).reduce(
    (x, S) => k(S) < k(x) ? S : x
  ).index, goal: w };
  function g(x) {
    return Gn(n, x, x)[0];
  }
}
function T_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: _, top: g }, x) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: g, end: Math.max(g, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const m = d ? s.find((_) => _.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((_) => {
    const g = { year: _.year, y: w, tall: u + (_ === m ? 12 * c : 0), slots: Array(12).fill(null) }, x = _ === m ? c : Math.max(0, u - c) / 12;
    for (const S of _.held) {
      const R = Number(S.day.slice(5, 7)) - 1, C = l ? 11 - R : R;
      g.slots[C] = { ...S, y: w + c + C * x, tall: x };
    }
    return w += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function Nl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var A_ = /* @__PURE__ */ M("<b> </b>"), R_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), P_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function z_(n, t) {
  Dt(t, !0);
  let a = re(t, "months", 19, () => []), r = re(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ V(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ V(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ V(
    null
    // the year that is open
  );
  const m = /* @__PURE__ */ B(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ B(() => T_(a(), e(m), e(l), e(d))), w = /* @__PURE__ */ B(() => e(h).rungs), k = /* @__PURE__ */ B(() => e(i) === null || !e(w).length ? null : Nl(e(h), e(i))), _ = /* @__PURE__ */ B(() => {
    const F = Array.from({ length: 12 }, (H, G) => wg(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? F.reverse() : F;
  });
  zt(() => {
    const F = e(o)?.slice(0, 4);
    if (e(c) || !F) return;
    const H = setTimeout(() => p(d, F, !0), s);
    return () => clearTimeout(H);
  });
  let g = null;
  zt(() => {
    r() || !a().length || (g = null, pn(S));
  });
  function x({ day: F, top: H }) {
    window.scrollTo(0, H), g = { day: F, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const F = g ? g.day : t.dayAt(window.scrollY);
    F !== void 0 && F?.slice(0, 7) !== e(o)?.slice(0, 7) && p(o, F, !0), e(o) && p(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (F) => Math.max(0, Math.min(e(l), F.clientY - F.currentTarget.getBoundingClientRect().top));
  function C(F) {
    F.button !== 0 || !e(w).length || (F.preventDefault(), F.currentTarget.setPointerCapture(F.pointerId), p(c, !0), p(i, R(F), !0), x(Nl(e(h), e(i))));
  }
  function D(F) {
    const H = e(i);
    p(i, R(F), !0), e(c) && e(i) !== H && x(Nl(e(h), e(i)));
  }
  function T(F) {
    p(c, !1), p(i, null), F.pointerType !== "mouse" && p(u, !1);
  }
  function z() {
    e(c) || (p(u, !1), p(i, null));
  }
  var O = P_();
  let L, E;
  St(O, 21, () => a().length > 1 ? e(w) : [], (F) => F.year, (F, H) => {
    const G = /* @__PURE__ */ B(() => e(o)?.startsWith(e(H).year));
    var U = R_();
    let oe, ce;
    var $ = f(U);
    let ee;
    var ue = f($), W = v($, 2);
    St(W, 17, () => e(H).slots, ja, (Y, ne, Z) => {
      var fe = A_();
      let Se;
      Vt(fe, "", {}, { "--slot": Z + 1 });
      var ve = f(fe);
      I(
        (he) => {
          Se = Ye(fe, 1, "svelte-13u5rpl", null, Se, he), N(ve, e(ne) ? e(_)[Z] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(G) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(k)?.day
          })
        ]
      ), b(Y, fe);
    }), I(
      (Y, ne) => {
        oe = Ye(U, 1, "rung svelte-13u5rpl", null, oe, { open: e(h).named && e(H).year === e(d) }), ce = Vt(U, "", ce, { "--y": `${e(H).y ?? ""}px` }), ee = Ye($, 1, "svelte-13u5rpl", null, ee, Y), N(ue, ne);
      },
      [
        () => ({
          here: e(G),
          aim: e(k)?.day.startsWith(e(H).year)
        }),
        () => e(H).year.slice(2)
      ]
    ), b(F, U);
  }), I(() => {
    L = Ye(O, 1, "edge svelte-13u5rpl", null, L, { using: e(u) }), ge(O, "hidden", r()), E = Vt(O, "", E, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ot("pointerenter", O, () => p(u, !0)), X("pointerdown", O, C), X("pointermove", O, D), X("pointerup", O, T), Ot("pointercancel", O, T), Ot("pointerleave", O, z), Ir(O, "clientHeight", (F) => p(l, F)), b(n, O), jt();
}
qt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, O_ = rs * rs / 2, ur = 32, Uc = 24, Yc = 8, C_ = 3, L_ = 15e3, N_ = 2, I_ = 4, D_ = 80;
function j_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), _ = 0, g = 0, x = 0, S = 0, R = !1, C = !1;
  function D(H) {
    if (!C) {
      m = H.slice(0, ur * (R ? s.length : Uc)), h = new Set(m);
      for (let G = m.length - 1; G >= 0; G--) {
        const U = o.get(m[G]);
        U !== void 0 && (o.delete(m[G]), o.set(m[G], U));
      }
      T();
    }
  }
  function T() {
    const H = performance.now();
    for (; !C && x < C_ && u.length < Yc * 2; ) {
      const G = [];
      for (const U of m)
        if (!(o.has(U) || i.has(U) || H - (c.get(U) ?? -1 / 0) < L_) && G.push(U) === Yc)
          break;
      if (!G.length) return;
      for (const U of G) i.add(U);
      z(G);
    }
  }
  async function z(H) {
    x++;
    try {
      const G = await fetch("/g?l=" + H.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const U = new Uint8Array(await G.arrayBuffer());
      let oe = H.length;
      H.forEach((ce, $) => {
        if (U[$] !== 1) {
          c.set(ce, performance.now()), i.delete(ce);
          return;
        }
        u.push({ hash: ce, data: U.subarray(oe, oe += O_) });
      });
    } catch {
      for (const G of H)
        c.set(G, performance.now()), i.delete(G);
    }
    x--, !C && (u.length && !S && (S = requestAnimationFrame(E)), T());
  }
  function O() {
    for (; !R; ) L();
    if (l.length) return l.pop();
    for (const [H, G] of o)
      if (!(h.has(H) || w.has(H)))
        return o.delete(H), G;
    return null;
  }
  function L() {
    const H = n.createTexture();
    if (n.bindTexture(r, H), n.texStorage3D(r, 1, t, rs, rs, ur), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(H), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const G = s.push(H) * ur - ur;
    for (let U = ur - 1; U >= 0; U--) l.push(G + U);
    R = s.length === Uc;
  }
  function E() {
    if (S = 0, C) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const H = performance.now() + 2;
    for (; u.length && d.length < I_ && performance.now() < H; ) {
      for (let G = 0; G < N_ && u.length; ) {
        const { hash: U, data: oe } = u.shift();
        if (i.delete(U), !h.has(U)) continue;
        const ce = O();
        if (ce === null) {
          c.set(U, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ce / ur)]), n.compressedTexSubImage3D(r, 0, 0, 0, ce % ur, rs, rs, 1, t, oe), o.set(U, ce), k.add(U), G++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(E)), k.size && !g && (g = setTimeout(F, Math.max(0, _ + D_ - performance.now()))), T();
  }
  function F() {
    g = 0, _ = performance.now();
    const H = k;
    k = /* @__PURE__ */ new Set(), a(H);
  }
  return {
    SIDE: rs,
    want: D,
    /** Where a photograph's is, or null. */
    find(H) {
      const G = o.get(H);
      return G === void 0 ? null : { texture: s[Math.floor(G / ur)], layer: G % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(H) {
      w = H;
    },
    stop() {
      C = !0, cancelAnimationFrame(S), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const Rr = 256, Kc = Rr * Rr / 2, F_ = 0.9, xs = 256, B_ = 128, H_ = 64, Gc = 2, q_ = 2, W_ = 5e3, U_ = 8, Y_ = 16, K_ = 4, G_ = 5, Xc = 1, Vc = [4, 4, 4, 4, 3, 2], Il = 21, Ki = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, X_ = 12, V_ = `#version 300 es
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
}`, J_ = `#version 300 es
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
function fi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Jc(n, t, { x: a, y: r, w: s, h: o }) {
  return Bi(n, t, s, o).map(({ rest: l }) => {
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
const vi = (n) => n > Rr * F_;
function Z_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Xc) : t * Xc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Q_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, V_], [n.FRAGMENT_SHADER, J_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function $_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Q_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [];
  let w = 0, k = !1, _ = !1;
  r.useProgram(o);
  const g = (Ie) => r.getUniformLocation(o, Ie), x = g("size"), S = g("from"), R = g("to"), C = g("turn"), D = g("spread"), T = g("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Vc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const O = j_(r, l, (Ie) => {
    for (const Ze of Ie) ye.has(Ze) && (Q = !0);
    Q && t.arrived();
  }), L = [];
  let E = 0, F = !1, H = 0, G = 0;
  function U() {
    for (; !_ && !k && !F && E < Gc && E + L.length < Gc + q_; ) {
      const Ie = t.next(H_);
      if (!Ie.length) break;
      for (const Ze of Ie) d.add(Ze);
      ce(Ie);
    }
    _ || E || L.length || (m.size && !k && !G && H < U_ && (G = setTimeout(oe, W_ * 2 ** Math.min(H++, 4))), t.idle());
  }
  function oe() {
    clearTimeout(G), G = 0, F = !1;
    for (const Ie of m) d.delete(Ie);
    m.clear(), U();
  }
  async function ce(Ie) {
    E++;
    try {
      const Ze = await fetch("/g?s=" + Ie.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const pe = new Uint8Array(await Ze.arrayBuffer()), be = Ie.filter((Te, je) => pe[je] === 1);
      be.length && (L.push({ hashes: be, data: pe.subarray(Ie.length) }), H = 0), Ie.forEach((Te, je) => pe[je] === 1 || m.add(Te));
    } catch {
      for (const Ze of Ie) m.add(Ze);
      F = !0;
    }
    E--, !_ && (L.length && ue(), U());
  }
  const $ = [];
  let ee = 0;
  function ue() {
    !ee && !_ && (ee = requestAnimationFrame(W));
  }
  function W() {
    if (ee = 0, _) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Ze = !1;
    for (; L.length && !k && $.length < K_ && performance.now() < Ie; ) {
      const pe = L[0], be = w % xs;
      if (be === 0 && !Y()) break;
      const Te = Math.min(Y_, pe.hashes.length, xs - be);
      r.bindTexture(i, h[Math.floor(w / xs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        Rr,
        Rr,
        Te,
        l,
        pe.data.subarray(0, Te * Kc)
      );
      for (const je of pe.hashes.splice(0, Te))
        u.set(je, w++), he.has(je) && (Q = !0);
      pe.data = pe.data.subarray(Te * Kc), pe.hashes.length || L.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    k && (L.length = 0), Ze && t.arrived(), L.length && ue(), U();
  }
  function Y() {
    if (h.length >= B_)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ne = 0, Z = 0, fe = 0, Se = 0, ve = !0;
  const he = /* @__PURE__ */ new Set(), ye = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), Q = !1, _e = "";
  function ie() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === _e && !ve) return !1;
    _e = Ie;
    const { rim: Ze, ink: pe, drops: be, shine: Te, dim: je } = Ki[_e];
    return r.uniform1f(g("px"), Se), r.uniform4fv(g("rim"), Ze), r.uniform3fv(g("shadow"), pe), r.uniform3fv(g("drops"), be), r.uniform1f(g("shine"), Te), r.uniform1f(g("dim"), je), !0;
  }
  function me(Ie, Ze, pe) {
    Ze === Z && Ie === fe && pe === Se || (Z = Ze, fe = Ie, Se = pe, a.width = Math.round(Ie * pe), a.height = Math.round(Ze * pe), a.style.width = Ie + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), ve = !0);
  }
  function Ve({ rows: Ie, items: Ze, width: pe, look: be, top: Te, upward: je, vh: at, whole: pt, between: Rt }) {
    if (_ || pe <= 0) return;
    const le = window.devicePixelRatio || 1, te = Math.min(at * G_, Math.ceil(pt), Math.floor(c / le));
    if (a.hidden = te <= 0, a.hidden) return;
    me(pe, te, le), ie() && (ve = !0);
    const Ae = Z_(Te, at, Z, pt, je), De = Te - ne < at * (je ? 2 : 0.25) && ne > 0 || ne + Z - Te - at < at * (je ? 0.25 : 2) && ne + Z < pt;
    if (!ve && (!De || Ae === ne)) return;
    ve = !1, ne = Ae, a.style.transform = "translateY(" + ne + "px)";
    const ct = [], xt = Rt(ne, ne + Z);
    for (let Le = xt ? xt[0] : 0; xt && Le <= xt[1]; Le++) {
      const { top: ut, height: mt } = Ie[Le];
      for (const { index: Mt, x: vt, w: J, dy: xe } of wr(Ie[Le], Ze, pe, be)) {
        const Be = { x: vt, y: ut + xe, w: J, h: mt - xe };
        ct.push({ index: Mt, a: Be, b: Be, fade: 0 });
      }
    }
    const He = $e(ct, Ze, be, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ke(He);
  }
  function $e(Ie, Ze, pe, be, Te) {
    const je = Se;
    he.clear(), ye.clear(), We = /* @__PURE__ */ new Set(), Q = !1;
    const at = [[], []];
    let pt = 0;
    const Rt = (De, ct, xt, He, Le, ut, mt) => {
      let Mt = u.get(De.s);
      Mt === void 0 && (he.add(De.s), Mt = u.get(ct.s), De = ct);
      let vt = Mt === void 0 ? null : h[Math.floor(Mt / xs)], J = Mt === void 0 ? -1 : Mt % xs;
      const xe = vi(Math.max(He.w, He.h, Le.w, Le.h) * je);
      if (ut <= 0 && (xe || Mt === void 0)) {
        const Ne = O.find(De.s);
        Ne && ({ texture: vt, layer: J } = Ne), xe && (Ne ? We : ye).add(De.s);
      }
      const [Be, et] = fi(De, He.w, He.h), [wt, _t] = He === Le ? [Be, et] : fi(De, Le.w, Le.h), lt = at[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(vt);
      Tt || lt.set(vt, Tt = []), Tt.push(
        He.x * je,
        (He.y - be) * je,
        He.w * je,
        He.h * je,
        Le.x * je,
        (Le.y - Te) * je,
        Le.w * je,
        Le.h * je,
        Be,
        et,
        wt,
        _t,
        J,
        (ut < 0 ? 3 : 5) * je,
        ut,
        mt,
        xt[0],
        xt[1],
        xt[2],
        Math.min(He.shown ?? He.h, He.h) * je,
        Math.min(Le.shown ?? Le.h, Le.h) * je
      ), pt++;
    };
    for (const { index: De, a: ct, b: xt, fade: He } of Ie) {
      const Le = Ze[De], ut = u.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ut) {
        he.add(Le.s);
        continue;
      }
      const mt = oo(pe, Le);
      if (Rt(Le, Le, ut, ct, xt, mt.length ? 0 : -1, He), !mt.length) continue;
      const Mt = Jc(pe, mt.length, ct), vt = ct === xt ? Mt : Jc(pe, mt.length, xt);
      mt.forEach((J, xe) => Rt(J, Le, ut, Mt[xe], vt[xe], xe + 1, He));
    }
    for (const De of at) De.reverse();
    const le = new Float32Array(pt * Il);
    let te = 0;
    for (const De of at.flat())
      for (const ct of De?.values() ?? [])
        le.set(ct, te), te += ct.length;
    const Ae = at.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([xt, He]) => ({ texture: xt, floats: He.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function Ke({ passes: Ie }) {
    let Ze = 0;
    for (const pe of Ie)
      for (const be of pe) {
        pe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, X_ * Se), Ce(Ze, be.reduce((Te, { floats: je }) => Te + je, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Te, floats: je } of be)
          r.bindTexture(i, Te), r.uniform1f(T, h.includes(Te) ? Rr : O.SIDE), Ce(Ze, je), Ze += je;
      }
  }
  function Ce(Ie, Ze) {
    let pe = Ie * 4;
    Vc.forEach((be, Te) => {
      r.vertexAttribPointer(Te, be, r.FLOAT, !1, Il * 4, pe), pe += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ze / Il);
  }
  const Qe = r.createBuffer();
  let Ee = null;
  function Je(Ie, Ze, pe, { width: be, top: Te, vh: je }) {
    if (_) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, me(be, Math.max(Z, je), at), (Te < ne || Te + je > ne + Z) && (ne = Te < ne ? Te : Te + je - Z, a.style.transform = "translateY(" + ne + "px)"), ie(), ve = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Ee?.near !== Ie.near || Q) && (Ee = { near: Ie.near, set: $e(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), O.pin(We)), r.uniform1f(S, (Ze[0] + Te - ne) * at), r.uniform1f(R, (Ze[1] + Te - ne) * at), r.uniform1f(C, pe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + Z - Te - je) * at), a.width, Math.ceil(je * at) + 1), Ke(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ee = null, O.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(C, 0), ve = !0;
  }
  function yt() {
    _ = !0, clearTimeout(G), cancelAnimationFrame(ee), L.length = 0, u.clear(), O.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (yt(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: Je,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: O.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => We.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      H = 0, F ? oe() : U();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ve = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Q && (ve = !0), Q;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, es = 18, Ar = 5, rl = 24, eb = 3, tb = 380, Zc = 50, nb = 16, df = (n, t, a) => n + (t - n) * a;
function Dl(n, t, a, r, s = () => 0) {
  return Bi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = df(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Os = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Qc = /* @__PURE__ */ new Map();
function ab(n, t) {
  const a = `${n} ${t}`;
  let r = Qc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ki[n];
  r = document.createElement("canvas"), r.width = Math.round((rl * 2 + 1) * t), r.height = Math.round((zn * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, rl * 2 + 1 - (zn - u) * 2, 200, Ar + u);
  };
  c(0), i.fillStyle = Os(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = Os(o, m), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Os(s, s[3]), i.fill(), Qc.set(a, r), r;
}
function rb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = 0;
  function w(T) {
    T && u.add(T), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const E of d) E.draw(z);
      const O = performance.now() + eb, L = [...u].map((E) => ({ one: E, near: a(E.el) }));
      L.sort((E, F) => Number(F.near) - Number(E.near));
      for (const { one: E, near: F } of L) {
        if (!F && performance.now() > O) break;
        u.delete(E), E.draw(z);
      }
      (u.size || d.size) && w();
    });
  }
  function k(T, z) {
    s.set(T, z), s.size > r && s.delete(s.keys().next().value);
  }
  function _(T) {
    const z = o.get(T);
    o.delete(T);
    for (const O of z ?? []) O.came(T);
  }
  function g() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [z, O] of T)
        O ? k(z, O) : o.has(z) && x(z), s.has(z) && _(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        x(T), s.has(T) && _(T);
    }, i;
  }
  function x(T) {
    if (l.has(T)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(T), z.complete && z.naturalWidth) {
      k(T, z);
      return;
    }
    l.set(T, z);
    const O = (L) => {
      l.get(T) === z && (l.delete(T), L && k(T, z), _(T));
    };
    z.decode().then(() => O(!0), () => O(!1));
  }
  function S(T) {
    const z = s.get(T);
    return z ? (s.delete(T), s.set(T, z), !0) : !1;
  }
  function R(T, z, O = null) {
    let L = T.filter((F) => !S(F));
    const E = L.length && O ? g() : null;
    E || L.forEach(x), L = L.filter((F) => !s.has(F));
    for (const F of L)
      o.has(F) || o.set(F, /* @__PURE__ */ new Set()), o.get(F).add(z);
    return E && E.postMessage({ need: L, list: O() }), L;
  }
  function C(T, z) {
    const O = o.get(T);
    O?.delete(z), !(!O || O.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function D() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const z = T.getContext("2d", { willReadFrequently: !0 }), O = /* @__PURE__ */ new Set();
    let L = null, E = !1, F = 0, H = 0, G = [], U = [];
    const oe = { el: T, came: ce, draw: $ };
    function ce(W) {
      O.delete(W), O.size || w(oe);
    }
    function $(W, Y = !1) {
      if (!L) return;
      const { frames: ne, w: Z, h: fe, look: Se, tint: ve } = L;
      let he = !1;
      U = ne.map((Ce, Qe) => {
        const Ee = Math.min(1, Math.max(0, (W - H - Zc - (Qe + 1) * nb) / tb));
        return he ||= Ee < 1 && G[Qe] !== F, df(G[Qe] ?? 0, F, 1 - (1 - Ee) ** 3);
      }), he ? d.add(oe) : d.delete(oe);
      const ye = window.devicePixelRatio || 1, We = Dl(Se, ne.length, Z, fe, () => 1), Q = Math.ceil(zn - We[We.length - 1].y), _e = Math.round((Z + zn * 2) * ye), ie = Math.round((Q + es) * ye);
      (T.width !== _e || T.height !== ie) && (T.width = _e, T.height = ie, T.style.width = Z + zn * 2 + "px", T.style.height = Q + es + "px", T.style.top = -Q + "px", T.style.left = -zn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = E ? getComputedStyle(T).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, _e, ie), z.setTransform(ye, 0, 0, ye, zn * ye, Q * ye);
      const $e = Dl(Se, ne.length, Z, fe, (Ce) => U[Ce]);
      for (let Ce = $e.length - 1; Ce >= 0; Ce--)
        ee($e[Ce], ne[Ce], ve, Ce + 1, me, ye, Ve, Y);
      if (Y) return;
      const Ke = z.createLinearGradient(0, Ar - 1, 0, es);
      Ke.addColorStop(0, "rgb(0 0 0 / 0)"), Ke.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ke, z.fillRect(-zn, Ar - 1, Z + zn * 2, es), z.globalCompositeOperation = "source-over";
    }
    function ee({ x: W, y: Y, w: ne, h: Z }, fe, Se, ve, he, ye, We, Q) {
      const { shine: _e, dim: ie, rim: me } = Ki[he];
      if (Q) {
        const Je = (ot, yt) => {
          z.beginPath(), z.roundRect(W - ot, Y - ot, ne + ot * 2, es - Y + Ar * 2, Ar + ot), z.fillStyle = yt, z.fill();
        };
        Je(1, Os(me, me[3])), Je(0, Os(Se.map((ot) => ot * (1 - ie * ve))));
        return;
      }
      const Ve = ab(he, ye), $e = Math.min(rl, ne / 2 + zn) * ye, Ke = Math.min(Z, es - Y), Ce = (Je, ot, yt, Ie, Ze) => z.drawImage(Ve, Je, 0, ot, Ze * ye, yt, Y - zn, Ie, Ze);
      Ce(0, $e, W - zn, $e / ye, zn + Ke), Ce(rl * ye, ye, W - zn + $e / ye, ne + zn * 2 - $e * 2 / ye, zn + 1), Ce(Ve.width - $e, $e, W + ne + zn - $e / ye, $e / ye, zn + Ke);
      const Qe = (Je = 0) => z.roundRect(W, Y + Je, ne, Ke + Ar, [Ar, Ar, 0, 0]);
      z.save(), z.beginPath(), Qe(), z.fillStyle = Os(Se), z.fill(), z.clip();
      const Ee = s.get(fe.s);
      if (Ee) {
        const [Je, ot] = fi({ w: Ee.width, h: Ee.height }, ne, Z), [yt, Ie] = [Ee.width * Je, Ee.height * ot], [Ze, pe] = [(Ee.width - yt) / 2, (Ee.height - Ie) / 2];
        z.drawImage(Ee, Ze, pe, yt, Ie * Ke / Z, W, Y, ne, Ke);
      }
      z.globalAlpha = We ? 0.5 : ie * ve, z.fillStyle = We || "#000", z.fillRect(W, Y, ne, Ke), _e && (z.beginPath(), Qe(), Qe(1), z.globalAlpha = _e, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ue() {
      for (const W of O) C(W, oe);
      O.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, Y, ne, Z, fe, Se = null) {
        ue(), L = { frames: W, w: Y, h: ne, look: Z, tint: fe ?? [0.12, 0.12, 0.14] }, T.hidden = !1, m.add(oe), [F, H, G] = [0, 0, W.map(() => 0)];
        for (const ve of R(W.map(({ s: he }) => he), oe, Se)) O.add(ve);
        $(performance.now(), O.size > 0);
      },
      /** The cover is another size. */
      resize(W, Y) {
        L && (Object.assign(L, { w: W, h: Y }), $(performance.now()));
      },
      hide() {
        L && (ue(), L = null, E = !1, T.hidden = !0, m.delete(oe), u.delete(oe), d.delete(oe));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !L || F === Number(W) || ([G, F, H] = [U, Number(W), performance.now()], W || (H -= Zc), d.add(oe), w(oe));
      },
      /** Selected, or not any more. */
      wash(W) {
        E !== W && (E = W, L && w(oe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!L) return /* @__PURE__ */ new Map();
        const W = Dl(L.look, L.frames.length, L.w, L.h, (Y) => U[Y]);
        return new Map(L.frames.map(({ id: Y }, ne) => [Y, W[ne]]));
      }
    };
  }
  return {
    create: D,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, z = !1) {
      if (!T.length && !i) return;
      const L = T.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !S(E)).reverse();
      g()?.postMessage({ lists: T.map(({ list: E }) => E), needs: L, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((z) => {
        const O = /* @__PURE__ */ new Set(), L = {
          came(E) {
            O.delete(E), O.size || z();
          }
        };
        for (const E of R(T, L)) O.add(E);
        O.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of m) w(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const sb = 1.35, ob = 1.55, lb = 1.1, ib = 25, cb = 15;
function ub({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? ib : cb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function $c(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Hi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? ob : sb));
  return a ? l.find((i) => s(a(i), a(n)) >= lb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const eu = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function db(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function fb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function vb(n, t, a, r) {
  const s = (_, g) => {
    const x = _.rows[g];
    return wr(x, _.items, _.width, _.look).map(({ index: S, x: R, w: C, dy: D }) => ({
      index: S,
      x: R,
      y: x.top + D,
      w: C,
      h: x.height - D,
      top: x.top
    }));
  }, o = Gn(n.rows, ...a), l = Gn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = gb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), m = [], h = ({ x: _, w: g }) => _ + g <= 0 || _ >= n.width, w = (_, [g, x]) => _.top + _.height >= g && _.top <= x;
  for (const [_, g] of u) {
    if (!w(n.rows[_], a) && !w(t.rows[g], r)) continue;
    const x = s(n, _), S = s(t, g), R = Math.max(x[0].index, S[0].index), C = Math.min(x[x.length - 1].index, S[S.length - 1].index), D = (T, z) => T[z - T[0].index];
    for (const T of x) {
      const { index: z } = T, O = z >= R && z <= C, L = z < R ? R : C, E = O ? D(S, z) : tu(T, D(x, L), D(S, L));
      m.push({ index: z, a: T, b: E, only: O ? 0 : -1, fade: O || h(E) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: z } = T;
      if (z >= R && z <= C) continue;
      const O = z < R ? R : C, L = tu(T, D(S, O), D(x, O));
      m.push({ index: z, a: L, b: T, only: 1, fade: h(L) ? 0 : 1 });
    }
  }
  const k = (_, g, x, S, R) => {
    const [C, D] = sl(_.rows, i, c);
    for (let T = C; T <= D; T++) {
      if (S.has(T) || !w(_.rows[T], x)) continue;
      const z = pb(_, g, S, T);
      for (const O of s(_, T)) {
        const L = z(O);
        m.push({ index: O.index, a: R < 0 ? O : L, b: R < 0 ? L : O, only: R, fade: R });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), m;
}
function sl(n, t, a) {
  const r = (s) => {
    let o = 0, l = n.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      n[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function hb(n, t, a) {
  let [r] = sl(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function gb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = sl(n, a, r), [c, u] = sl(t, a, r), d = [];
  for (let w = l, k = c; w <= i && k <= u; ) {
    const _ = Math.min(n[w].to, t[k].to) - Math.max(n[w].from, t[k].from), g = Math.abs(n[w].top + n[w].height / 2 - s);
    _ > 0 && d.push({ i: w, j: k, worth: _ / (1 + 2 * g / o) }), n[w].to < t[k].to ? w++ : k++;
  }
  d.sort((w, k) => k.worth - w.worth);
  const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: w, j: k } of d)
    m.has(w) || h.has(k) || (m.set(w, k), h.set(k, w));
  return { ofA: m, ofB: h };
}
function tu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function pb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + m - i, top: h.top + m - i });
}
const nu = 2500, mb = 6e4, wb = 1500, au = 2, _b = 200, ru = 0.5, bb = 2, yb = 2, xb = 3e3, kb = 4, su = 1, jl = 2, ou = 4, Sb = 3e7, Co = 1.2, Lo = 110, Mb = 40, Eb = 2200, lu = 120, Tb = 450, Ab = 4, Rb = 80, iu = 150, Pb = 900, zb = 4, Ob = 400, ks = 8, Cb = 12, Lb = 4, Nb = 48, cu = 4, uu = 1, Ib = 200, En = /* @__PURE__ */ new WeakMap();
function Db(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function jb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Fb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = rb({
    address: uc,
    online: gn,
    seen: (y) => lt.has(Number(y.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let k = 0, _ = null, g = a.look ?? "plain", x = g, S = a.order ?? null, R = a.beside ?? !1, C = a.tall ?? Us, D = zs(C), T = 0, z = null, O = null, L = null, E = null, F = !1, H = !1, G = 0, U = 0, oe = 0, ce = a.onState || (() => {
  }), $ = !0, ee = 0, ue = !1, W = !1, Y = null, ne = !1;
  const Z = () => F || w.length > 0;
  function fe(y) {
    y.length && !r.length && (k = Math.max(k, Wn(y[0])));
    for (const A of y) (Wn(A) <= k ? r : w).push(A);
    a.folded?.(w.length ? Wn(w[0]) : null, _);
  }
  function Se(y) {
    if (G <= 0) return;
    const A = s.length, j = Fe ? Fe.began : D;
    if (h = qo(s, r, h, G, y, g, S, R, j), s.length > A) {
      const q = s[s.length - 1];
      T = q.top + q.height + On;
      for (const se of s.slice(A)) o.push(...Rl(se, r, G, g));
    }
    he();
  }
  function ve() {
    const y = _ ? _.reduce((se, we) => se + (we.t <= k ? we.tiles : 0), 0) : O;
    if (y === null || Z() || G <= 0 || h >= y) return 0;
    const A = s.length ? h / s.length : Math.max(1, G / D), j = s.length ? T / s.length : D + On, q = Math.round((y - h) / A * j);
    return Math.max(0, Math.min(q, Sb - T));
  }
  function he() {
    n.style.height = T + ve() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function ye() {
    return window.scrollY - n.offsetTop;
  }
  function We(y) {
    for (const se of [c, i])
      for (let we = se.length - 1; we >= 0; we--)
        if (se[we].classList.contains("stacked") === y) return se.splice(we, 1)[0];
    const A = document.createElement("div");
    A.className = y ? "tile stacked" : "tile", A.tabIndex = -1;
    const j = document.createElement("div");
    j.className = "tile-photo";
    const q = document.createElement("img");
    return q.decoding = "async", q.draggable = !1, q.addEventListener("load", () => {
      En.get(A).thumbed = !0, Ze(A);
    }), q.addEventListener("error", () => A.classList.add("missing")), j.appendChild(q), A.appendChild(j), En.set(A, { img: q, photo: j, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Q(y, A, j = !1) {
    const q = En.get(A);
    for (const se of [q.img, ...q.cards.map((we) => we.firstChild)])
      se.complete || se.removeAttribute("src");
    if (Ie(q), q.deck?.hide(), q.asked = q.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), q.photo.style.backgroundImage = "", l.delete(y), _t.delete(y), q.kept = j && !A.contains(document.activeElement), q.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function _e(y) {
    const A = En.get(y);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((q) => q.firstChild.complete) && y.classList.add("dealt");
  }
  function ie(y, A) {
    const j = En.get(y);
    for (!d && !j.deck && (j.deck = m.create(), y.insertBefore(j.deck.el, j.photo)); d && j.cards.length < A; ) {
      const q = document.createElement("div");
      q.className = "print", q.hidden = !0;
      const se = document.createElement("img");
      se.decoding = "async", se.draggable = !1, se.fetchPriority = "low", se.addEventListener("load", () => {
        q.classList.add("in"), _e(y);
      }), se.addEventListener("error", () => _e(y)), q.appendChild(se), y.insertBefore(q, y.firstChild), q.style.setProperty("--deep", String(j.cards.length + 1)), j.cards.push(q);
    }
    j.tally || (j.tally = document.createElement("span"), j.tally.className = "tally-chip", j.tally.textContent = "0", j.photo.appendChild(j.tally));
  }
  function me(y, A, j, q, se, we) {
    const Me = En.get(y);
    j.length && ie(y, j.length), y.classList.remove("dealt"), Me.frames = d ? j : [], Me.w = q, Me.h = se, !d && j.length && Me.deck.show(j, q, se, g, He(A), we && !te ? null : () => Ge(Number(y.dataset.index)));
    for (const Ue of Me.cards)
      Ue.hidden || (Ue.hidden = !0, Ue.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(A.n));
  }
  function Ve(y, A) {
    const j = Bi(g, y.frames.length, y.w, y.h);
    y.frames.forEach((q, se) => {
      const we = y.cards[se];
      we.dataset.id = String(q.id), we.className = A ? "print" : "print prompt", we.style.setProperty("--rest", je(j[se].rest)), we.style.setProperty("--open", je(j[se].open)), we.hidden = !1, we.firstChild.src = uc(q.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), Ke = /* @__PURE__ */ new Map();
  let Ce = 0;
  const Qe = (y, A) => a.sharp && !$e.has(y.s) && F1(y, A.w, A.h, devicePixelRatio);
  function Ee(y = ye(), A = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && te >= Co) return;
    const j = d ? 0 : Math.min(A, te * iu) * (ue ? -1 : 1), q = [];
    for (const [se, we] of l) {
      const Me = En.get(we), Ue = r[se];
      if (!Me.edge && !Qe(Ue, Me)) continue;
      const st = Me.y + Me.h / 2 - y - A / 2, nt = Math.abs(st - j) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > A * 2 ? (Ie(Me), Ze(we)) : ns(Ct) > Me.edge && nt < A && q.push({ el: we, item: Ue, away: nt, long: Ct });
    }
    q.sort((se, we) => se.away - we.away);
    for (const { el: se, item: we, long: Me } of q.slice(0, Ab - Ce)) Je(se, we.s, Me);
  }
  async function Je(y, A, j) {
    const q = En.get(y), se = new Image();
    yt(q), q.coming = se;
    const we = new Promise((Me, Ue) => q.halt = Ue);
    q.edge = ns(j), se.alt = "", se.draggable = !1, se.src = Jo(A, j), Ce++;
    try {
      const Me = se.decode().catch((Ue) => {
        if (q.coming !== se || gn || q.edge === ns(1 / 0)) throw Ue;
        return q.edge = ns(1 / 0), se.src = Jo(A), se.decode();
      });
      await Promise.race([Me, we]), q.coming === se && ot(q, A, se);
    } catch {
      q.coming === se && (q.coming = null, q.sharp || (q.edge = 0, $e.add(A)));
    }
    Ze(y), Ce--, Ee(Ae.top, Ae.vh);
  }
  function ot(y, A, j) {
    y.sharp?.remove(), y.sharp = j, y.coming = null, y.img.after(j), Ke.delete(A), Ke.set(A, { img: j, edge: y.edge }), Ke.size > Rb && Ke.delete(Ke.keys().next().value);
  }
  function yt(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), yt(y), y.sharp = null, y.edge = 0;
  }
  function Ze(y) {
    const A = En.get(y), j = r[Number(y.dataset.index)];
    if (!j || !A.thumbed) return;
    const q = !A.sharp && y.classList.contains("backed") && d?.clear(j.s) && Qe(j, A);
    y.classList.toggle("loaded", !q);
  }
  let pe = null, be = 0;
  function Te(y, A) {
    if (!d) return;
    const j = te === 0;
    if (clearTimeout(be), j || (be = setTimeout(() => {
      !$ || Fe || (te = 0, Te(ye(), window.innerHeight));
    }, Lo)), pe && pe.tall === D && pe.still === j && pe.count === s.length && Math.abs(pe.top - y) < A / 4) return;
    pe = { top: y, tall: D, still: j, count: s.length };
    const se = ue ? -1 : 1, we = y + A / 2 + te * iu * se, [Me, Ue] = ue ? [cu, uu] : [uu, cu], st = Gn(s, we - A * (0.5 + Me), we + A * (0.5 + Ue));
    if (!st) return d.want([]);
    const nt = [];
    for (let sn = st[0]; sn <= st[1]; sn++) {
      const _a = s[sn], ba = (_a.top + _a.height / 2 - we) * se;
      nt.push({ row: _a, away: ba < 0 ? -ba * 2 : ba });
    }
    nt.sort((sn, _a) => sn.away - _a.away);
    const Ct = [];
    for (const { row: sn } of nt)
      for (const { index: _a, w: ba } of wr(sn, r, G, g))
        (vi(Math.max(ba, sn.height) * devicePixelRatio) || j && Ct.length < Ib) && Ct.push(r[_a].s);
    d.want(Ct);
  }
  const je = ({ y, s: A }) => `translateY(${y.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let at = 0;
  function pt(y = ye()) {
    if (clearTimeout(at), at = 0, g === "plain" || !$ || !d) return;
    const A = window.innerHeight, j = y - A / 2, q = Gn(s, j, j + A * 2);
    if (q)
      for (let se = s[q[0]].from; se < s[q[1]].to; se++) {
        const we = En.get(l.get(se));
        if (!we || we.asked || (we.asked = !0, !we.frames.length)) continue;
        const Me = l.get(se).classList.contains("backed");
        Ve(we, te === 0 && !we.kept && !Me && lt.has(se));
      }
  }
  let Rt = 0, le = 0, te = 0, Ae = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: A }) {
    te < Co ? (pt(y), Ee(y, A)) : (d || Ee(y, A), clearTimeout(at), at = setTimeout(() => {
      te = 0, pt(), Ee();
    }, Lo));
  }
  function ct(y, A, j, q, se, we) {
    let Me = l.get(y);
    const Ue = r[y];
    if (_t.delete(y)) {
      const st = En.get(Me);
      st.w = q, st.h = se, st.deck?.resize(q, se), Me.classList.contains("loaded") || u.push(y);
    }
    if (!Me) {
      const st = oo(g, Ue);
      Me = We(st.length > 0), Me.dataset.index = String(y);
      const nt = En.get(Me).img;
      me(Me, Ue, st, q, se, we), nt.fetchPriority = we ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = Es(Ue.s), nt.complete && nt.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ue.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const sn = Qe(Ue, En.get(Me)) ? Ke.get(Ue.s) : null;
      sn && !sn.img.isConnected && sn.edge >= ns(Math.max(q, se) * devicePixelRatio) && (En.get(Me).edge = sn.edge, ot(En.get(Me), Ue.s, sn.img)), Ct || u.push(y), a.fill && a.fill(Me, Ue), xt(Me), Me.isConnected || n.appendChild(Me), l.set(y, Me);
    }
    En.get(Me).y = j, Me.style.width = q + "px", Me.style.height = se + "px", Me.style.transform = "translate(" + A + "px," + j + "px)";
  }
  function xt(y) {
    En.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Le(y, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (En.get(y).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ut() {
    oe = 0;
    const y = performance.now() + kb, A = [];
    for (const q of u) {
      const se = l.get(q);
      se && !se.classList.contains("loaded") && A.push(q);
    }
    A.sort((q, se) => Number(lt.has(se)) - Number(lt.has(q)));
    let j = 0;
    for (; j < A.length && performance.now() < y; ) {
      const q = A[j++];
      Le(l.get(q), r[q]);
    }
    u.length = 0;
    for (const q of A.slice(j)) u.push(q);
    u.length && (oe = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), Mt = [];
  let vt = "";
  function J(y, A) {
    const j = o.length ? Gn(o, y - A, y + A * 2) : null, q = j ? j.join() : "";
    if (q !== vt) {
      vt = q;
      for (const [se, we] of mt)
        j && se >= j[0] && se <= j[1] || (mt.delete(se), we.remove(), Mt.push(we));
      for (let se = j?.[0] ?? 0; j && se <= j[1]; se++) {
        if (mt.has(se)) continue;
        const we = o[se], Me = Mt.pop() ?? a.makeHead();
        Me.dataset.head = String(se), xe(Me, we), n.appendChild(Me), mt.set(se, Me);
      }
    }
  }
  function xe(y, A) {
    y.style.width = A.w + "px", y.style.height = A.height + "px", y.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(y, A, A.part ? [] : et(A.at));
  }
  function Be() {
    for (const y of mt.values())
      y.remove(), Mt.push(y);
    mt.clear(), o.length = 0, vt = "";
  }
  function et(y) {
    let A = y + 1;
    for (; A < r.length && !ci(r, A, S); ) A++;
    return r.slice(y, A);
  }
  let wt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Ne = 0;
  function gt(y, A, j) {
    cancelAnimationFrame(Tt), Tt = 0;
    const q = j ? 1 / 0 : performance.now() + yb, se = s[y[0]].from, we = s[y[1]].to, Me = [];
    for (const on of l.keys()) (on < se || on >= we) && Me.push(on);
    const Ue = [];
    for (let on = y[0]; on <= y[1]; on++) Ue.push(on);
    const st = window.innerHeight, nt = (on) => on.top < A + st && on.top + on.height > A, Ct = (on) => nt(on) ? 0 : on.top < A === ue ? 1 : 2;
    Ue.sort((on, Fn) => Ct(s[on]) - Ct(s[Fn]) || (ue ? Fn - on : on - Fn)), lt.clear();
    for (const on of Ue) {
      if (!nt(s[on])) break;
      for (let Fn = s[on].from; Fn < s[on].to; Fn++) lt.add(Fn);
    }
    let sn = !1, _a = 0;
    const ba = !rt(A, st);
    for (const on of Ue) {
      const Fn = s[on];
      if (!(!_t.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(ba && nt(Fn)) && q < 1 / 0 && (sn = _a++ >= bb || performance.now() > q))
          break;
        for (let Gs = Fn.from; Gs < Fn.to && Me.length; Gs++) {
          const Xs = Me.pop();
          Q(Xs, l.get(Xs), !0);
        }
        Nt(Fn, nt(Fn));
      }
    }
    for (const on of c) on.remove();
    for (i.push(...c.splice(0)); Me.length && !(sn ||= performance.now() > q); ) {
      const on = Me.pop();
      Q(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Pt())), u.length && !oe && (oe = requestAnimationFrame(ut));
  }
  function Nt(y, A) {
    for (const j of wr(y, r, G, g))
      ct(j.index, j.x, y.top + j.dy, j.w, y.height - j.dy, A);
  }
  function Pt(y = !1) {
    if (!$ || Fe) return;
    const A = window.innerHeight, j = window.scrollY, q = j - n.offsetTop, se = performance.now();
    if (Ae = { top: q, vh: A }, j !== Rt) {
      ue = j > 0 && j < Rt;
      const nt = Math.max(1, se - le);
      te += (Math.abs(j - Rt) / nt - te) * (1 - Math.exp(-nt / Mb)), Rt = ee = j, le = se;
    } else se - le >= Lo && (te = 0);
    d?.paint({
      rows: s,
      items: r,
      width: G,
      look: g,
      top: q,
      upward: ue,
      vh: A,
      whole: T,
      between: (nt, Ct) => Gn(s, nt, Ct)
    }), Te(q, A), J(q, A);
    const we = rt(q, A), Me = we ? ru : ue ? jl : su, Ue = we ? ru : ue ? su : jl, st = Gn(s, q - A * Me, q + A * (1 + Ue));
    if (st) {
      if (j !== wt && (wt = j, Sn = ue ? Math.max(0, s[st[0]].from - _b) : s[st[0]].from), clearTimeout(Ne), !y && te >= Co && we) {
        clearTimeout(at), Ne = setTimeout(Pt, Lo);
        return;
      }
      te && Pe(st, A), gt(st, q, y), ke(st, A), te || Pe(st, A), De(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function ke(y, A) {
    if (d || !a.readAhead || te < Co) return;
    const j = ue ? -1 : 1, q = Math.min(te * Pb, A * zb), se = s[ue ? y[0] : y[1]];
    for (let we = (ue ? y[0] : y[1]) + j; s[we] && !(Math.abs(s[we].top - se.top) > q); we += j)
      for (let Me = s[we].from; Me < s[we].to; Me++) {
        const { s: Ue } = r[Me];
        if (kt.has(Ue)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Es(Ue), kt.set(Ue, st);
      }
    for (const [we, Me] of kt) {
      if (kt.size <= Ob) break;
      Me.complete || Me.removeAttribute("src"), kt.delete(we);
    }
  }
  let Oe = -1;
  function Ge(y) {
    const A = y - y % ks;
    return r.slice(A, A + ks).flatMap((j) => oo(g, j).map(({ s: q }) => q));
  }
  function Pe(y, A) {
    if (d || !a.readAhead || g === "plain") return;
    const j = ue ? y[0] : y[1];
    if (j === Oe) return;
    Oe = j;
    const q = (nt) => {
      const [Ct, sn] = Gn(s, Ae.top - A * nt, Ae.top + A * (1 + nt)) ?? y;
      return [Math.floor(s[Ct].from / ks), Math.ceil(s[sn].to / ks)];
    }, [se, we] = q(Cb), Me = q(Lb), Ue = Math.floor(s[j].from / ks), st = [];
    for (let nt = se; nt < we; nt++) {
      const Ct = (nt - Ue) * (ue ? -1 : 1);
      st.push({ k: nt, away: Ct < 0 ? -Ct * 2 : Ct, close: nt >= Me[0] && nt < Me[1] });
    }
    st.sort((nt, Ct) => nt.away - Ct.away), st.length = Math.min(st.length, Nb), m.ahead(st.map(({ k: nt, close: Ct }) => ({ list: Ge(nt * ks), close: Ct })), te > 0);
  }
  function rt(y, A) {
    const j = d && Gn(s, y, y + A);
    if (!j) return !1;
    const q = s[j[0]].from, se = s[j[1]].to;
    let we = 0;
    for (let Me = q; Me < se; Me++) d.has(r[Me].s) || we++;
    return we <= (se - q) * 0.1;
  }
  function it(y = ye()) {
    return G <= 0 || !$ ? !1 : T - (y + window.innerHeight) < nu;
  }
  function tt() {
    return a.readAhead && $ && G > 0 && !Z() && r.length < mb;
  }
  function bt() {
    tt() ? ht(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let y = 0; y < au; y++) tn();
  }
  let Ft = Promise.resolve();
  function ht(y = !1) {
    return H || Z() || ne || (H = !0, Ft = Jn(y)), Ft;
  }
  function At(y) {
    typeof y.stacks == "number" ? (O = y.stacks, L = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (O = y.total);
  }
  function Ht(y, A) {
    z === null && (_ = y.parts ?? null), fe(y.photos), z = y.next, F = z === null, At(y), Se(Z()), d?.spoil(), Pt(), d?.load(), ce({ loading: !A, count: r.length, exhausted: Z(), total: O, tiles: L, stacked: E });
  }
  async function Wt() {
    const y = U, A = Y;
    let j = !1;
    ce({ loading: !0, exhausted: !1 });
    try {
      const q = await a.fetchPage(null);
      if (y !== U) return;
      const se = [];
      qo(se, q.photos, 0, G, q.next === null, g, A.order, A.beside, D);
      const we = se.findIndex((Ue) => Ue.top > window.innerHeight - n.offsetTop), Me = q.photos.slice(0, se[we < 0 ? se.length - 1 : we]?.to ?? 0);
      if (await kn(Me, A.pictures), y !== U) return;
      _n(A.order, A.beside), Ht(q, !1);
    } catch (q) {
      if (j = !0, y !== U) return;
      _n(A.order, A.beside), ce({ error: String(q) });
    } finally {
      y === U && (H = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: O, tiles: L, stacked: E }), !j && !Z() && it() ? ht() : j || bt());
    }
  }
  function kn(y, A) {
    const j = y.filter(({ s: q }) => !d?.has(q)).map(({ s: q }) => {
      const se = new Image();
      return A.push(se), se.fetchPriority = "high", se.src = Es(q), se.decode().catch(() => {
      });
    });
    return d || j.push(m.ready(y.flatMap((q) => oo(g, q).map(({ s: se }) => se)))), Promise.race([Promise.all(j), new Promise((q) => setTimeout(q, wb))]);
  }
  function _n(y, A) {
    Y = null, Sa(), S = y, R = A;
    for (const [j, q] of Array.from(l)) Q(j, q);
    m.ahead([]), Oe = -1, r.length = 0, w.length = 0, k = 0, _ = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, h = 0, T = 0, bn = wa = null, z = null, O = null, L = null, E = null, F = !1, n.style.height = "0px", d?.spoil(), ee = 0, $ && window.scrollTo(0, 0);
  }
  async function Jn(y) {
    const A = U;
    let j = !1;
    ce({ loading: !y, count: r.length, exhausted: Z(), total: O, tiles: L, stacked: E });
    try {
      do {
        const q = await a.fetchPage(z);
        if (A !== U) return;
        Ht(q, y);
      } while (!Z() && it());
    } catch (q) {
      j = !0, A === U && ce({ error: String(q) });
    } finally {
      A === U && (H = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: O, tiles: L, stacked: E }), j || bt());
    }
  }
  function In() {
    w.length && (da(), k = Wn(w[0]), fe(w.splice(0)), Se(Z()), d?.spoil(), Pt(), ce({ count: r.length, exhausted: Z() }), it() ? ht() : bt());
  }
  const Jt = /* @__PURE__ */ new Set();
  let Zt = 0, Sn = 0;
  function Wa(y) {
    for (let A = 0; A < r.length; A++) {
      Sn >= r.length && (Sn = 0);
      const j = y(r[Sn]);
      if (j) return j;
      Sn++;
    }
    return null;
  }
  const un = () => Wa(({ s: y }) => Jt.has(y) || d?.has(y) ? null : y);
  function en(y) {
    const A = /* @__PURE__ */ new Set(), j = ({ s: we }) => !A.has(we) && !d.asked(we), q = (we) => j(we) ? we.s : null, se = (we) => oo(g, we).find(j)?.s;
    for (const we of [q, se])
      for (let Me; A.size < y && (Me = Wa(we)); ) A.add(Me);
    return [...A];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Zt >= au) return;
    Zt++;
    let y = 0;
    for (let A; $ && !H && y < 3 && (A = un()) !== null; ) {
      Jt.add(A);
      try {
        await (await fetch(Es(A), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, Jt.delete(A), await new Promise((j) => setTimeout(j, 1e3));
      }
    }
    Zt--;
  }
  let na = 0;
  function aa() {
    $ && (ee = window.scrollY, !na && (na = requestAnimationFrame(() => {
      na = 0;
      const y = ye();
      Pt(), nn && qe(), it(y) && ht();
    })));
  }
  let bn = null;
  function ca() {
    const y = Gn(s, ye(), ye() + window.innerHeight), A = [];
    if (y)
      for (const j of s.slice(y[0], y[1] + 1))
        for (let q = j.from; q < j.to; q++)
          A.push({ id: r[q].id, at: q, offset: j.top - ye() });
    return A;
  }
  function ar() {
    if (bn?.y === window.scrollY) return [bn.anchor];
    const y = ca(), A = y.filter((j) => j.offset >= n.offsetTop);
    return A.length ? A : y;
  }
  function Kn(y, A = null) {
    Sa(), wa = pe = null;
    const j = A ?? ca(), q = !d && !y && g === x;
    x = g;
    for (const [Ue, st] of Array.from(l))
      q && !st.classList.contains("backed") ? _t.add(Ue) : Q(Ue, st);
    s.length = 0, Be(), u.length = 0, h = 0, T = 0, d?.spoil();
    const se = j.find((Ue) => Ue.offset >= n.offsetTop) ?? j[0];
    let we = bn && bn.y === window.scrollY ? bn.anchor : se;
    if (y) {
      y();
      const Ue = new Map(r.flatMap((nt, Ct) => (nt.m ?? [nt]).map((sn) => [sn.id, Ct]))), st = j.filter((nt) => Ue.has(nt.id)).map((nt) => ({ ...nt, at: Ue.get(nt.id), by: Math.abs(Ue.get(nt.id) - nt.at) }));
      we = st.reduce((nt, Ct) => Ct.by < nt.by ? Ct : nt, st[0]);
    }
    Se(Z());
    const Me = we && s.find((Ue) => Ue.to > we.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - we.offset), bn = { anchor: we, y: window.scrollY }) : bn = null, Pt(!0);
    for (const Ue of _t) Q(Ue, l.get(Ue));
    a.laid?.(), it() && ht();
  }
  let Fe = null, wa = null;
  const jr = () => $ && d !== null && rt(ye(), window.innerHeight);
  function Fr(y, A) {
    const j = y.rows.find((q) => q.to > A.at) ?? y.rows[y.rows.length - 1];
    return y.middle = A.at < 0 ? 0 : j.top + j.height / 2, y;
  }
  function kr(y) {
    const A = -rr(y), j = Gn(y.rows, A, A + window.innerHeight) ?? [0, 0], { from: q } = y.rows[j[0]], { to: se } = y.rows[j[1]];
    return (we) => hb(ua(we).rows, q, se);
  }
  function ua(y) {
    let A = Fe.views.get(y);
    if (A) return A;
    A = y === Fe.began ? { rows: s, packed: h } : { rows: [] }, A.packed ??= qo(A.rows, r, 0, G, Z(), g, S, R, y);
    const j = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: y, items: r, width: G, look: g, whole: j.top + j.height + On }), Fe.views.set(y, Fr(A, Fe.anchor)), A;
  }
  function Br() {
    const y = window.scrollY;
    if (!Fe && wa?.y === y) return wa.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [j] = Gn(s, ye() + A, ye() + A), q = (we) => Math.abs(we.x + we.w / 2 - G / 2), { index: se } = wr(s[j], r, G, g).reduce((we, Me) => q(Me) < q(we) ? Me : we);
    return { at: se, y: s[j].top + s[j].height / 2 - ye() };
  }
  function Sr(y) {
    const A = performance.now();
    if (!Fe) {
      const j = Br(), q = n.offsetTop;
      Fe = {
        began: D,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: j,
        size: D,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: q,
        foot: document.documentElement.scrollHeight - q - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Fe.a = ua(D), clearTimeout(Ne), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    Fe.dragged = A - Fe.since < lu, Fe.since = A, C = y, D = zs(y);
  }
  const rr = (y) => fb({
    middle: y.middle,
    y: Fe.anchor.y,
    whole: y.whole,
    head: Fe.head,
    foot: Z() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(y) {
    const A = Fe.dragged && y - Fe.since < lu;
    let j = A ? C : D;
    if (Fe.b && !A) {
      const { a: { size: q }, b: { size: se } } = Fe;
      if (j > Math.min(q, se) && j < Math.max(q, se)) {
        const we = kr(Fe.a);
        j = eu(we(D), we(q), we(se)) < 0.5 ? q : se;
      }
    }
    for (Object.assign(Fe, ub(Fe, j, Math.min(40, y - Fe.then), A), { then: y }); ; ) {
      if (!Fe.b) {
        const { size: se, a: we } = Fe;
        if (se === we.size) return 0;
        const Me = se > we.size ? Math.max(se, j) : Math.min(se, j), Ue = $c(we.size, Me, A ? kr(we) : null);
        if (Ue === null) return 0;
        Fe.b = ua(Ue);
      }
      const q = eu(Fe.size, Fe.a.size, Fe.b.size);
      if (q > 0 && q < 1) return q;
      q >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Hr() {
    const y = performance.now(), A = window.innerHeight, j = window.scrollY;
    if (Math.abs(j - Fe.y) > A) {
      Fe.anchor = Br();
      for (const Ct of Fe.views.values()) Fr(Ct, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else j !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (j - Fe.y) });
    Fe.y = j;
    const q = ms(y), { a: se } = Fe, we = Fe.b ?? se, Me = [se, we].map(rr), Ue = (Ct) => Ct?.a === se && Ct.b === we && Ct.spans.every(([sn, _a], ba) => -Me[ba] >= sn && A - Me[ba] <= _a);
    Ue(Fe.near) ? Fe.b && Wr(A) : (Fe.near = Ue(Fe.ahead) ? Fe.ahead : qr(se, we, A), Fe.ahead = null, sr(Fe.near, A), Ys());
    const { near: st } = Fe, nt = j - Fe.head;
    n.classList.add("zooming"), d.glide(st, Me.map((Ct, sn) => Ct + st.down[sn]), q, { width: G, top: nt, vh: A }), Ua(Me, q, nt), !Fe.b && Fe.size === D && y - Fe.since > Tb ? Yr() : Fe.frame = requestAnimationFrame(Hr);
  }
  function qr(y, A, j) {
    const q = j * 0.4, se = [y, A].map(rr).map((Ue) => [-Ue - q, j - Ue + q]), we = vb(y, A, se[0], se[1]), Me = Ur(A, 1, we);
    return y !== A && Me.push(...Ur(y, 0, we)), { a: y, b: A, near: we, items: r, look: g, down: se.map(([Ue]) => Ue), spans: se, signs: Me };
  }
  function sr(y, A) {
    const [{ down: j }, q] = [y, A / 2 + A * 0.4], se = [];
    for (const { index: we, a: Me, b: Ue } of y.near)
      vi(Math.max(Me.w, Me.h, Ue.w, Ue.h) * devicePixelRatio) && se.push({ s: r[we].s, away: Math.abs(Ue.y + Ue.h / 2 - j[1] - q) });
    pe = null, d.want(se.sort((we, Me) => we.away - Me.away).map(({ s: we }) => we));
  }
  function Wr(y) {
    if (Fe.ahead) return;
    const { a: A, b: j } = Fe, q = j.size > A.size ? 1 / 0 : 0;
    let se = !1;
    const we = kr(j), Me = $c(j.size, q, (Ue) => Fe.views.has(Ue) ? we(Ue) : se ? q : (se = !0, we(Ue)));
    Me !== null && !se && (Fe.ahead = qr(j, ua(Me), y));
  }
  function Ys() {
    for (const { el: y } of Fe.signs) y.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: y }) => y));
  }
  function Ur(y, A, j) {
    const q = /* @__PURE__ */ new Map();
    for (const st of j)
      (A ? st.only >= 0 : st.only < 0) && q.set(st.index, st);
    const se = [];
    if (!q.size) return se;
    const we = Math.max(...q.keys()), Me = Math.min(...q.keys()), Ue = y.rows.filter((st) => st.to > Me && st.from <= we);
    for (const st of Ue.flatMap((nt) => Rl(nt, r, G, g))) {
      const nt = q.get(st.at);
      if (!nt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), xe(Ct, st);
      const sn = A ? nt.b : nt.a;
      st.part && (Ct.style.width = st.w + "px"), se.push({ el: Ct, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return se;
  }
  function Ua(y, A, j) {
    for (const { el: q, box: se, right: we, down: Me } of Fe.signs) {
      const Ue = se.a.top + y[0], st = se.a.x + (se.b.x - se.a.x) * A + we, nt = Ue + (se.b.top + y[1] - Ue) * A + Me + j;
      q.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", se.only && (q.style.opacity = db(se.only, A).toFixed(3));
    }
  }
  function Sa() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: y } of Fe.signs) y.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: y, anchor: A } = Fe, j = Math.round(Fe.head - rr(y));
    if (Sa(), y.rows !== s) {
      for (const [q, se] of Array.from(l)) Q(q, se);
      Be(), u.length = 0, s.length = 0;
      for (const q of y.rows) {
        s.push(q);
        for (const se of Rl(q, r, G, g)) o.push(se);
      }
      h = y.packed, T = y.whole, Se(Z());
    }
    if (bn = null, !$) {
      ee = j;
      return;
    }
    window.scrollY !== j && window.scrollTo(0, j), Rt = ee = window.scrollY, le = performance.now(), te = 0, wa = { anchor: A, y: window.scrollY }, Pt(), a.laid?.(), it() && ht();
  }
  function da() {
    Fe && (Fe.a = ua(D), Yr());
  }
  async function Mr() {
    const y = ++U;
    H = !0, ce({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Ue = Gn(s, ye(), ye() + window.innerHeight * (1 + jl));
      return Ue ? s[Ue[1]].to : 0;
    }, j = [], q = /* @__PURE__ */ new Map(), se = () => {
      if (!ne || window.scrollY <= 0) return j.length >= A();
      const Ue = ar(), st = Ue.filter((nt) => q.has(nt.id)).map((nt) => q.get(nt.id));
      return st.length * 2 > Ue.length && j.length >= Math.max(...st) + 2 * ca().length;
    };
    let we = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(we);
        if (y !== U) return;
        we === null && (_ = st.parts ?? null);
        for (const nt of st.photos) {
          if (ne) for (const Ct of nt.m ?? [nt]) q.set(Ct.id, j.length);
          j.push(nt);
        }
        we = st.next, At(st);
      } while (we !== null && !se());
      const Ue = ne ? ar() : null;
      ne = !1, H = !1, z = we, F = we === null, Kn(() => {
        r.length = 0, w.length = 0, fe(j);
      }, Ue);
    } catch (Ue) {
      Me = !0, y === U && ce({ error: String(Ue) });
    } finally {
      y === U && (Me && (H = !1), ce({ loading: !1, count: r.length, exhausted: Z(), total: O, tiles: L, stacked: E }), Me || bt());
    }
  }
  function Kr() {
    if (!$) return;
    const y = n.clientWidth;
    y === G || y <= 0 || (G = y, Kn());
  }
  let Gr = !1, nn = null, Na = 0, Zn = null, Ya = !1;
  function ae(y, A) {
    const j = n.getBoundingClientRect();
    return { x: y - j.left, y: A - j.top };
  }
  function ze(y) {
    Zn || (Zn = document.createElement("div"), Zn.className = "marquee", n.appendChild(Zn)), Zn.hidden = !1, Zn.style.width = y.right - y.left + "px", Zn.style.height = y.bottom - y.top + "px", Zn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function qe() {
    if (!nn) return;
    const { x: y, y: A } = ae(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(y - nn.ax) < ou && Math.abs(A - nn.ay) < ou) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const j = {
      left: Math.min(nn.ax, y),
      right: Math.max(nn.ax, y),
      top: Math.min(nn.ay, A),
      bottom: Math.max(nn.ay, A)
    };
    ze(j), a.sweepMove(Pl(s, r, G, j, g).map((q) => r[q]));
  }
  function Et(y) {
    if (da(), Ya = !1, !Gr || y.button !== 0 || y.shiftKey) return;
    const { x: A, y: j } = ae(y.clientX, y.clientY), se = Pl(s, r, G, { left: A, top: j, right: A, bottom: j }, g);
    nn = {
      ax: A,
      ay: j,
      cx: y.clientX,
      cy: y.clientY,
      index: se.length ? se[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Xt), window.addEventListener("pointercancel", Xt);
  }
  function It(y) {
    nn && (nn.cx = y.clientX, nn.cy = y.clientY, !Na && (Na = requestAnimationFrame(() => {
      Na = 0, qe();
    })));
  }
  function Xt(y) {
    if (!nn) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), cancelAnimationFrame(Na), Na = 0, nn.cx = y.clientX, nn.cy = y.clientY, qe();
    const A = nn.live;
    nn = null, Zn && (Zn.hidden = !0), A && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Et);
  function dn(y) {
    const A = y.target.closest(".tile");
    if (A || !d) return A;
    const { x: j, y: q } = ae(y.clientX, y.clientY), [se] = Pl(s, r, G, { left: j, top: q, right: j, bottom: q }, g);
    return se === void 0 ? null : (Pt(!0), l.get(se) ?? null);
  }
  function Dn(y) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const A = y.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], y);
      return;
    }
    const j = dn(y);
    if (!j || !n.contains(j)) return;
    const q = Number(j.dataset.index), se = r[q];
    se && a.activate && a.activate(se, y, j, q);
  }
  n.addEventListener("click", Dn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function fa(y) {
    const A = En.get(y.target.closest(".tile"));
    for (const q of A?.cards ?? []) q.classList.remove("prompt");
    const j = y.type === "pointerover" && y.pointerType === "mouse" && !Xr.matches ? A?.deck : null;
    j !== or && (or?.open(!1), j?.open(!0), or = j);
  }
  n.addEventListener("pointerover", fa), n.addEventListener("pointerleave", fa);
  const vn = new MutationObserver(m.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function xn(y) {
    const A = a.menu && dn(y);
    if (!A) return;
    const j = Number(A.dataset.index);
    r[j] && a.menu(r[j], y, A, j);
  }
  n.addEventListener("contextmenu", xn), window.addEventListener("scroll", aa, { passive: !0 });
  let jn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Kr, 100);
  });
  lr.observe(n);
  const Vr = new IntersectionObserver(
    (y) => {
      $ && y.some((A) => A.isIntersecting) && ht();
    },
    { rootMargin: "0px 0px " + nu + "px 0px" }
  );
  Vr.observe(t);
  let Ks = 3, Er = 0;
  function Ma() {
    !a.readAhead || a.sparing || Ks-- <= 0 || (pe = null, d = $_(n, {
      next: (y) => $ ? en(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Bt,
      lost: () => {
        d = null, Sa(), Kn(), bt(), Er = setTimeout(() => {
          Ma(), bt();
        }, xb);
      }
    }));
  }
  return G = n.clientWidth, ht(), Ma(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, A = !1) {
      U++, ne = !1;
      for (const j of Y?.pictures ?? []) j.complete || j.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: y, beside: A, pictures: [] }, H = !0, Ft = Wt();
        return;
      }
      H = !1, _n(y, A), Pt(), ht();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const A = typeof y == "number" ? y : null;
      A !== O && (O = A, he(), ce({ total: O }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, A] of mt) a.fillHead(A, o[y], et(o[y].at));
      if (a.fill)
        for (const [y, A] of l)
          a.fill(A, r[y]), xt(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, A = C, j = S, q = R) {
      Y && (Object.assign(Y, { order: j, beside: q }), [j, q] = [S, R]);
      const se = y === g && j === S && q === R;
      if (!(se && A === C)) {
        if (se && (Fe || jr())) {
          Sr(A);
          return;
        }
        g = y, C = A, D = zs(A), S = j, R = q, G = n.clientWidth, Kn(), bt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== $ && ($ = y, da(), clearTimeout(at), y && (window.scrollTo(0, ee), Kr(), Pt(!0), W ? this.refresh() : it() ? ht() : bt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !$, W ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ft = Mr(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ne = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: r[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const A = (q) => q.id === y || q.m?.some((se) => se.id === y);
      let j = 0;
      for (; ; ) {
        for (; j < r.length; j++) if (A(r[j])) return j;
        if (w.length) {
          In();
          continue;
        }
        if (F) return -1;
        const q = r.length;
        if (await ht(), r.length === q) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      Fe && (da(), Pt(!0));
      const A = l.get(y);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Eb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (da(); y >= h && !Z(); ) {
        const se = h;
        if (await ht(), h === se) break;
      }
      const A = s.find((se) => se.to > y);
      if (!A) return null;
      const j = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - j)), Pt(!0);
      const q = l.get(y);
      return q ? { item: r[y], tile: q } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: da,
    unfold: In,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Gr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const A = U, j = Dr(r, y, S);
      let q = y;
      for (; !ci(r, q, S); ) q--;
      for (; ; ) {
        const se = et(q), we = r.length;
        if (Z() || q + se.length < we - Fi) return { from: q, day: j, items: se };
        if (await ht(), A !== U || r.length === we) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, A) {
      return r.slice(Math.min(y, A), Math.max(y, A) + 1);
    },
    destroy() {
      U++, $ = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", fa), n.removeEventListener("pointerleave", fa), vn.disconnect(), m.destroy(), n.removeEventListener("contextmenu", xn), clearTimeout(at), n.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", aa), lr.disconnect(), Vr.disconnect(), clearTimeout(jn), clearTimeout(Ne), clearTimeout(Er), cancelAnimationFrame(Tt), cancelAnimationFrame(oe), Sa(), d?.destroy(), cancelAnimationFrame(Na), Zn?.remove();
    }
  };
}
var Bb = /* @__PURE__ */ M("<small> </small>"), Hb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), qb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function du(n, t) {
  Dt(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, Us), c = re(t, "active", 3, !0), u = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), m = re(t, "excludedDirs", 19, () => []), h = re(t, "selecting", 3, !1), w = re(t, "selectedKeys", 19, () => []), k = re(t, "onActivate", 3, () => {
  }), _ = re(t, "onMenu", 3, null), g = re(t, "onDay", 3, () => {
  }), x = re(t, "onOverride", 3, async () => null), S = re(t, "onExcludeFolder", 3, () => {
  }), R = re(t, "onState", 3, () => {
  }), C = re(t, "onSweepStart", 3, () => {
  }), D = re(t, "onSweepMove", 3, () => {
  }), T = re(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ V(null), O = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(null), E = null, F = "", H = "";
  const G = /* @__PURE__ */ B(() => new Set(w())), U = { null: "exclude", exclude: "include", include: "clear" };
  function oe(J) {
    const xe = J.toLowerCase().startsWith(Fs.toLowerCase()) ? J.slice(Fs.length + 1) : J;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ce(J) {
    const xe = document.createElement("div");
    xe.className = "tile-path", J.appendChild(xe);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", J.appendChild(Be);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", J.appendChild(et);
  }
  function $(J, xe) {
    const Be = J.querySelector(".tile-path");
    Be && (Be.textContent = xe.p ? oe(xe.p) : "");
    const et = J.querySelector(".dirchip");
    if (et) {
      const _t = Rd(xe.p ?? ""), lt = _t !== "" && Di(m(), _t);
      et.hidden = _t === "", et.disabled = lt, et.dataset.state = lt ? "exclude" : "none", et.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const wt = J.querySelector(".chip");
    wt && (wt.dataset.state = xe.o || "none", wt.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", wt.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ee = /* @__PURE__ */ B(() => d() === "off" ? null : u()), ue = /* @__PURE__ */ B(() => d() === "beside"), W = M_();
  let Y = !0, ne = !1;
  function Z() {
    if (Y && e(z).clientWidth > 0) {
      const J = zs(i());
      W.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ne, e(ee), e(ue), J), Y = !1;
    }
    return W;
  }
  const fe = (J) => c() ? Z().dayAt(J) : void 0;
  let Se = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ve() {
    Y = !0, e(ee) && requestIdleCallback(() => {
      e(z) && e(ee) && p(Se, Z() && ne ? W.months() : []);
    });
  }
  let he = null;
  function ye(J) {
    const xe = J.target.closest(".tile");
    if (!xe || J.ctrlKey || J.altKey || J.metaKey) return;
    const Be = Number(xe.dataset.index);
    if (J.key === "Tab" && J.shiftKey) {
      e(L).tabIndex = -1, setTimeout(() => e(L).tabIndex = 0);
      return;
    }
    if (J.key === "Enter" || J.key === " " && h()) {
      J.preventDefault(), J.repeat || k()(E.at(Be).item, xe, Be, J.shiftKey);
      return;
    }
    const et = Z().step(Be, J.key, window.innerHeight - e(z).offsetTop, he);
    et && (J.preventDefault(), he = et.goal, et.at !== Be && We(et.at));
  }
  async function We(J) {
    Q(J), E.at(J).tile || await E.walkTo(J), E.focus(J);
  }
  function Q(J) {
    const { top: xe, height: Be, lead: et } = W.rowOf(J), wt = xe - et, _t = Be + et, lt = h() ? 78 : 14, Tt = wt + _t + e(z).offsetTop + lt - window.innerHeight;
    window.scrollY > wt ? window.scrollTo(0, wt) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function _e() {
    E.finishZoom();
    const J = Z().firstBelow(window.scrollY);
    J >= 0 && We(J);
  }
  function ie(J) {
    const xe = J.target.closest(".tile"), Be = xe && E.at(Number(xe.dataset.index)).item;
    if (!Be) return;
    const et = Be.d ? mr(Be.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Be.n > 1 ? `${et}, stack of ${Be.n}` : et);
  }
  function me() {
    e(L).tabIndex = 0, e(L).addEventListener("focus", _e), e(z).addEventListener("keydown", ye), e(z).addEventListener("pointerdown", () => he = null), e(z).addEventListener("focusin", ie);
  }
  function Ve(J) {
    const xe = document.createElement("span");
    xe.className = "tick", J.appendChild(xe);
  }
  function $e(J, xe) {
    J.dataset.selected = e(G).has(al(xe)) ? "on" : "off";
  }
  function Ke() {
    const J = document.createElement("div");
    J.className = "day", J.setAttribute("role", "heading"), J.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, J.append(xe, Be), J;
  }
  function Ce(J, xe, Be, et) {
    const wt = _g(xe, Be);
    J.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = wt[_t], lt;
    })), J.classList.toggle("first", Be), J.classList.toggle("leads", et);
  }
  let Qe = /* @__PURE__ */ V(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ V(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Je(J, xe) {
    const Be = e(Ee).find((_t) => _t.t === xe), et = document.createElement("strong");
    et.textContent = Be?.title ?? "";
    const wt = document.createElement("span");
    wt.textContent = Be?.about ?? "", J.replaceChildren(et, ` ${Be?.photos.toLocaleString() ?? ""}`, wt), J.title = "";
  }
  function ot(J, { day: xe, month: Be, w: et, beside: wt, leads: _t, part: lt = 0 }, Tt) {
    J.classList.toggle("beside", wt === !0), J.classList.toggle("part", lt > 0);
    const [Ne, gt] = J.children;
    if (Ne.disabled = lt > 0, lt) return Je(Ne, lt);
    wt ? Ce(Ne, xe, Be, _t) : Ne.replaceChildren(...bg(xe, Be, et).flatMap(([ke, Oe], Ge) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = ke, [Ge ? " · " : "", Pe, Oe && " " + Oe];
    }));
    const Nt = xe ? mr(xe) : "No date";
    Ne.title = h() || !xe ? "" : `See only ${Nt}`;
    const Pt = h() ? Tt.filter((ke) => e(G).has(al(ke))).length : 0, kt = Pt ? Pt === Tt.length ? "all" : "some" : "none";
    gt.dataset.state = kt, gt.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", gt.setAttribute("aria-label", `Select the whole day, ${Nt}`), gt.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  wn(() => (E = Fb(e(z), e(O), {
    fetchPage: (J) => t.fetchPage(J),
    thumbHash: Ii,
    average: Zg,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ce : Ve,
    fill: o() ? $ : $e,
    look: pn(() => l()),
    tall: pn(() => i()),
    order: pn(() => e(ee)),
    beside: pn(() => e(ue)),
    folded: (J, xe) => {
      p(Qe, J, !0), p(Ee, xe ?? []);
    },
    makeHead: Ke,
    fillHead: ot,
    head: ({ day: J, at: xe, part: Be }, et) => {
      !Be && et.target.closest(".day-all, .day-name") && g()(J, xe);
    },
    laid: ve,
    menu: _() ? (J, xe, Be, et) => {
      xe.preventDefault(), _()(J, Be, et, xe.clientX, xe.clientY);
    } : null,
    onState: (J) => {
      ne = J.exhausted ?? ne, ve(), R()(J);
    },
    sweepStart: (J, xe) => C()(J, xe),
    sweepMove: (J) => D()(J),
    sweepEnd: () => T()(),
    activate: async (J, xe, Be, et) => {
      if (xe.target.closest(".dirchip")) {
        S()(J);
        return;
      }
      if (!xe.target.closest(".chip")) {
        k()(J, Be, et, xe.shiftKey);
        return;
      }
      const wt = U[J.o ?? "null"];
      J.o = await x()(J, wt), $(Be, J);
    }
  }), F = a(), H = r(), E.setSweeping(h()), E.setActive(c()), o() || me(), () => E?.destroy())), zt(() => {
    E?.setSweeping(h());
  }), zt(() => {
    const J = a(), xe = r(), Be = s(), et = c(), wt = l(), _t = i(), lt = e(ee), Tt = e(ue);
    E && (E.setActive(et), et && (Y = !0, J !== F ? (F = J, p(Se, []), E.setLook(wt, _t), E.reset(lt, Tt)) : (E.setLook(wt, _t, lt, Tt), xe !== H && E.regroup()), H = xe, Be !== null && E.setTotal(Be)));
  });
  function yt() {
    E?.finishZoom();
  }
  function Ie(J) {
    return E?.walkTo(J);
  }
  function Ze() {
    return E?.refresh();
  }
  function pe(J) {
    return E?.at(J);
  }
  function be(J) {
    E?.focus(J);
  }
  async function Te(J) {
    return await E?.indexOf(J) ?? -1;
  }
  function je(J) {
    E?.flash(J);
  }
  function at(J, xe) {
    return E?.itemsBetween(J, xe) ?? [];
  }
  async function pt(J) {
    return await E?.dayAround(J) ?? { from: J, day: null, items: [] };
  }
  let Rt = "";
  zt(() => {
    const J = m().join(`
`);
    !E || J === Rt || (Rt = J, E.refill());
  });
  let le = null, te = !1;
  zt(() => {
    const J = w(), xe = h();
    !E || J === le && xe === te || (le = J, te = xe, E.refill());
  });
  var Ae = {
    finishZoom: yt,
    walkTo: Ie,
    refresh: Ze,
    tileAt: pe,
    focusTile: be,
    indexOf: Te,
    flash: je,
    itemsBetween: at,
    dayAround: pt
  }, De = qb();
  Ot("resize", mn, () => Y = !0);
  var ct = Xe(De);
  {
    var xt = (J) => {
      {
        let xe = /* @__PURE__ */ B(() => !c());
        z_(J, {
          dayAt: fe,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    K(ct, (J) => {
      e(ee) && J(xt);
    });
  }
  var He = v(ct, 2);
  Yn(He, (J) => p(L, J), () => e(L));
  var Le = v(He, 2);
  let ut;
  var mt = f(Le);
  Yn(mt, (J) => p(O, J), () => e(O)), Yn(Le, (J) => p(z, J), () => e(z));
  var Mt = v(Le, 2);
  {
    var vt = (J) => {
      const xe = /* @__PURE__ */ B(() => e(Ee).find((kt) => kt.t === e(Qe))), Be = /* @__PURE__ */ B(() => e(Ee).filter((kt) => kt.t > e(Qe)));
      var et = Hb(), wt = f(et), _t = f(wt), lt = v(_t), Tt = f(lt), Ne = v(wt, 2), gt = f(Ne), Nt = v(Ne, 2);
      {
        var Pt = (kt) => {
          var ke = Bb(), Oe = f(ke);
          I((Ge) => N(Oe, `Then ${Ge ?? ""}`), [
            () => e(Be).map((Ge) => `${Ge.photos.toLocaleString()} ${Ge.title.toLowerCase()}`).join(", ")
          ]), b(kt, ke);
        };
        K(Nt, (kt) => {
          e(Be).length && kt(Pt);
        });
      }
      I(
        (kt, ke) => {
          N(_t, `Show ${kt ?? ""} more: `), N(Tt, ke), N(gt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), X("click", wt, () => E.unfold()), b(J, et);
    };
    K(Mt, (J) => {
      e(Qe) !== null && c() && J(vt);
    });
  }
  return I(() => {
    ge(He, "hidden", !c()), ut = Ye(Le, 1, "canvas", null, ut, { selecting: h() }), ge(Le, "hidden", !c());
  }), b(n, De), jt(Ae);
}
qt(["click"]);
const ff = "photos.stack", fu = { on: !0, level: null };
function Wb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...fu };
  }
  return t === null || typeof t != "object" ? { ...fu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Ub() {
  return Wb(localStorage.getItem(ff));
}
function vu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(ff, JSON.stringify(a)), a;
}
function Yb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Fl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Kb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Gb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Xb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Vb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Jb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Zb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Qb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), $b = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ey = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ty(n, t) {
  Dt(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function c(k) {
    const _ = t.screen.id === 0 && r().find((g) => g.predicate === k.key)?.term;
    return _ ? $o(_) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Pd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = ea(), h = Xe(m);
  {
    var w = (k) => {
      var _ = ey(), g = f(_), x = f(g), S = f(x);
      {
        var R = (L) => {
          var E = Kb();
          b(L, E);
        };
        K(S, (L) => {
          e(i) && L(R);
        });
      }
      var C = v(S), D = f(C), T = v(C, 3);
      {
        var z = (L) => {
          var E = Gb(), F = f(E);
          I(() => N(F, t.screen.heading[1])), b(L, E);
        };
        K(T, (L) => {
          t.screen.heading[1] && L(z);
        });
      }
      var O = v(g);
      St(O, 21, a, ja, (L, E, F) => {
        const H = /* @__PURE__ */ B(() => e(u).get(e(E).key));
        var G = $b();
        let U;
        var oe = f(G);
        {
          var ce = (Q) => {
            const _e = /* @__PURE__ */ B(() => l().has(e(E).key));
            var ie = Vb(), me = f(ie);
            let Ve;
            var $e = f(me);
            {
              var Ke = (Ce) => {
                var Qe = Xb();
                b(Ce, Qe);
              };
              K($e, (Ce) => {
                e(_e) && Ce(Ke);
              });
            }
            I(
              (Ce) => {
                Ve = Ye(me, 1, "check svelte-1v3p82v", null, Ve, { on: e(_e) }), ge(me, "aria-checked", e(_e)), ge(me, "aria-label", `Tick ${Ce ?? ""}`);
              },
              [() => c(e(E))]
            ), X("click", me, (Ce) => {
              Ce.stopPropagation(), t.oncheck(e(E), F, Ce.shiftKey);
            }), b(Q, ie);
          };
          K(oe, (Q) => {
            e(i) && Q(ce);
          });
        }
        var $ = v(oe), ee = f($), ue = f(ee);
        {
          var W = (Q) => {
            var _e = Jb(), ie = f(_e);
            I(() => {
              ge(_e, "aria-label", d[e(H)]), ge(ie, "d", e(H) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), b(Q, _e);
          };
          K(ue, (Q) => {
            e(H) && Q(W);
          });
        }
        var Y = v(ee, 2);
        {
          var ne = (Q) => {
            var _e = Zb(), ie = f(_e);
            I(
              (me) => {
                ge(_e, "aria-pressed", o() === e(E).key), N(ie, me);
              },
              [() => c(e(E))]
            ), b(Q, _e);
          }, Z = (Q) => {
            var _e = fn();
            I((ie) => N(_e, ie), [() => c(e(E))]), b(Q, _e);
          };
          K(Y, (Q) => {
            t.screen.sheet !== !1 ? Q(ne) : Q(Z, -1);
          });
        }
        var fe = v($), Se = f(fe), ve = v(fe), he = f(ve), ye = v(ve);
        {
          var We = (Q) => {
            var _e = Qb(), ie = f(_e);
            I(() => N(ie, e(E).detail ?? "")), b(Q, _e);
          };
          K(ye, (Q) => {
            t.screen.heading[1] && Q(We);
          });
        }
        I(
          (Q, _e) => {
            U = Ye(G, 1, "svelte-1v3p82v", null, U, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ye(ee, 1, `mark ${e(H) ?? "" ?? ""}`, "svelte-1v3p82v"), ge(ee, "title", d[e(H)] ?? ""), N(Se, Q), N(he, _e);
          },
          [() => ft(e(E).paths), () => ta(e(E).bytes)]
        ), X("click", G, () => t.onpick(e(E))), b(L, G);
      }), I(() => N(D, t.screen.heading[0] ?? "")), b(k, _);
    };
    K(h, (k) => {
      a().length && k(w);
    });
  }
  b(n, m), jt();
}
qt(["click"]);
var ny = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ay = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), ry = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), sy = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function hu(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, !1), r = re(t, "action", 3, null), s = re(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  wn(() => (c(), i));
  var u = sy();
  let d;
  var m = f(u);
  {
    var h = (R) => {
      var C = ny();
      b(R, C);
    };
    K(m, (R) => {
      a() && R(h);
    });
  }
  var w = v(m, 2), k = f(w), _ = v(w, 2);
  {
    var g = (R) => {
      var C = ay(), D = f(C);
      I(() => N(D, r().label)), X("click", C, () => {
        r().run(), s()();
      }), b(R, C);
    };
    K(_, (R) => {
      r() && R(g);
    });
  }
  var x = v(_, 2);
  {
    var S = (R) => {
      var C = ry();
      X("click", C, () => s()()), b(R, C);
    };
    K(x, (R) => {
      a() && R(S);
    });
  }
  Rn(u, (R) => Pn?.(R)), I(() => {
    d = Ye(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), N(k, t.text);
  }), Ot("pointerenter", u, i), Ot("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ka(1, u, () => js, () => ({ duration: 180 })), ka(2, u, () => js, () => ({ duration: 120 })), b(n, u), jt();
}
qt(["focusin", "focusout", "click"]);
var oy = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), ly = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), iy = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), cy = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), uy = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), dy = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), fy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), vy = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), hy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), gy = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), py = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function my(n, t) {
  Dt(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set()));
  async function d(x) {
    p(c, new Set(e(c)).add(x), !0);
    const S = await t.onload(x), R = new Map(e(l)), C = new Set(e(u));
    S ? (R.set(x, S), C.delete(x)) : C.add(x), p(l, R, !0), p(u, C, !0), p(c, new Set([...e(c)].filter((D) => D !== x)), !0);
  }
  function m(x) {
    if (e(i).has(x)) {
      p(i, new Set([...e(i)].filter((S) => S !== x)), !0);
      return;
    }
    p(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let h = -1;
  zt(() => {
    const x = a();
    if (x !== h) {
      h = x, e(i).has(t.root) || p(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const w = /* @__PURE__ */ B(() => {
    const x = [], S = (T, z, O, L, E, F) => {
      const H = e(l).get(T), G = e(i).has(T);
      if (x.push({
        key: T,
        name: z,
        depth: O,
        paths: L,
        bytes: E,
        deeper: F,
        expanded: G,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Di(r(), T)
      }), !(!G || !H))
        for (const U of H.children)
          S(U.path, U.name, O + 1, U.paths, U.bytes, U.deeper);
    }, R = e(l).get(t.root), C = R ? R.children.reduce((T, z) => T + z.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((T, z) => T + z.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, C, D, !0), x;
  }), k = 8;
  var _ = py(), g = v(f(_), 2);
  St(g, 17, () => e(w), (x) => x.key, (x, S) => {
    var R = gy(), C = Xe(R);
    let D;
    var T = f(C);
    let z;
    var O = v(T, 2);
    {
      var L = (ve) => {
        var he = ly(), ye = f(he);
        {
          var We = (_e) => {
            var ie = fn("…");
            b(_e, ie);
          }, Q = (_e) => {
            var ie = oy(), me = f(ie);
            I(() => ge(me, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), b(_e, ie);
          };
          K(ye, (_e) => {
            e(S).loading ? _e(We) : _e(Q, -1);
          });
        }
        I(() => {
          ge(he, "aria-expanded", e(S).expanded), ge(he, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ge(he, "title", e(S).expanded ? "Close" : "Open");
        }), X("click", he, () => m(e(S).key)), b(ve, he);
      }, E = (ve) => {
        var he = iy();
        b(ve, he);
      };
      K(O, (ve) => {
        e(S).deeper ? ve(L) : ve(E, -1);
      });
    }
    var F = v(O, 2);
    {
      var H = (ve) => {
        var he = cy(), ye = f(he);
        I(() => N(ye, e(S).key)), b(ve, he);
      }, G = (ve) => {
        var he = uy(), ye = f(he);
        I(() => {
          ge(he, "title", `Show the kept files in ${e(S).key ?? ""}`), N(ye, e(S).name);
        }), X("click", he, () => t.onpick(e(S))), b(ve, he);
      };
      K(F, (ve) => {
        e(S).depth === 0 ? ve(H) : ve(G, -1);
      });
    }
    var U = v(F, 2), oe = f(U), ce = v(U, 2), $ = f(ce), ee = v(ce, 2), ue = f(ee);
    {
      var W = (ve) => {
        var he = dy();
        I(() => {
          he.disabled = o() || e(S).excluded, ge(he, "aria-label", `Exclude ${e(S).name ?? ""}`), ge(he, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), X("click", he, () => t.onexclude(e(S))), b(ve, he);
      };
      K(ue, (ve) => {
        e(S).depth > 0 && ve(W);
      });
    }
    var Y = v(C, 2);
    {
      var ne = (ve) => {
        var he = fy();
        let ye;
        I((We) => ye = Vt(he, "", ye, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), b(ve, he);
      }, Z = (ve) => {
        var he = vy();
        let ye;
        var We = f(he);
        I(
          (Q, _e, ie) => {
            ye = Vt(he, "", ye, Q), N(We, `${_e ?? ""} files directly inside · ${ie ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => ft(e(S).here.paths),
            () => ta(e(S).here.bytes)
          ]
        ), b(ve, he);
      };
      K(Y, (ve) => {
        e(S).expanded && e(S).failed ? ve(ne) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ve(Z, 1);
      });
    }
    var fe = v(Y, 2);
    {
      var Se = (ve) => {
        var he = hy();
        let ye;
        I((We) => ye = Vt(he, "", ye, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), b(ve, he);
      };
      K(fe, (ve) => {
        e(S).truncated && ve(Se);
      });
    }
    I(
      (ve, he, ye) => {
        D = Ye(C, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Vt(T, "", z, ve), N(oe, he), N($, ye);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => ft(e(S).paths),
        () => ta(e(S).bytes)
      ]
    ), b(x, R);
  }), b(n, _), jt();
}
qt(["click"]);
var wy = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), _y = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), by = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), yy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), xy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ky = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Sy = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), My = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ey(n, t) {
  Dt(t, !0);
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
        ["headerSide", "Sides", 0, (H) => Math.floor(H / 2), 1],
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
  let i = /* @__PURE__ */ V(Ut(fh())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Ut(Ai())), m = /* @__PURE__ */ V(Ut(window.innerWidth));
  const h = (H) => e(d) === "light" ? H.light : H.dark, w = (H) => H in ts ? ts : gr, k = (H) => `rgba(${H.r}, ${H.g}, ${H.b}, ${H.a})`, _ = /* @__PURE__ */ B(() => JSON.stringify(e(i), null, 2));
  wn(() => {
    const H = localStorage.getItem(a);
    if (H)
      try {
        p(i, Sl(JSON.parse(H)), !0);
        return;
      } catch {
      }
    Ti();
  });
  function g(H) {
    p(i, Sl({ ...e(i), ...H }), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function x(H) {
    p(i, Sl(H), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function S(H) {
    g({ [H]: w(H)[H] });
  }
  function R() {
    p(d, Ri(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(e(_)), p(u, !0);
  }
  var D = My();
  let T;
  var z = f(D), O = v(f(z), 4), L = f(O), E = v(z, 2);
  {
    var F = (H) => {
      var G = Sy();
      {
        const Ve = (Ke, Ce = $t, Qe = $t, Ee = $t) => {
          var Je = wy();
          let ot;
          I(() => {
            ot = Ye(Je, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), ge(Je, "aria-label", `Reset ${Ce() ?? ""}`);
          }), X("click", Je, function(...yt) {
            Ee()?.apply(this, yt);
          }), b(Ke, Je);
        };
        var U = v(f(G), 2);
        St(U, 17, () => r, ja, (Ke, Ce) => {
          var Qe = by(), Ee = f(Qe), Je = f(Ee), ot = v(Ee, 2), yt = f(ot), Ie = v(ot, 2);
          St(Ie, 17, () => e(Ce).rows, ja, (Ze, pe) => {
            var be = /* @__PURE__ */ B(() => cs(e(pe), 5));
            let Te = () => e(be)[0], je = () => e(be)[1], at = () => e(be)[2], pt = () => e(be)[3], Rt = () => e(be)[4];
            const le = /* @__PURE__ */ B(() => e(i)[Te()] !== w(Te())[Te()]), te = /* @__PURE__ */ B(() => typeof pt() == "function" ? pt()(e(m)) : pt());
            var Ae = _y();
            let De;
            var ct = f(Ae), xt = f(ct), He = v(ct, 2), Le = v(He, 2), ut = v(Le, 2);
            Ve(ut, je, () => e(le), () => () => S(Te())), I(() => {
              De = Ye(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), N(xt, je()), ge(He, "min", at()), ge(He, "max", e(te)), ge(He, "step", Rt()), ge(He, "aria-label", je()), hr(He, e(i)[Te()]), ge(Le, "min", at()), ge(Le, "max", e(te)), ge(Le, "step", Rt()), ge(Le, "aria-label", `${je() ?? ""} value`), hr(Le, e(i)[Te()]);
            }), X("input", He, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), X("input", Le, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), b(Ze, Ae);
          }), I(() => {
            N(Je, e(Ce).title), N(yt, e(Ce).note);
          }), b(Ke, Qe);
        });
        var oe = v(U, 2), ce = f(oe), $ = v(oe, 2), ee = f($), ue = v($, 2);
        St(ue, 17, () => dh, ja, (Ke, Ce) => {
          const Qe = /* @__PURE__ */ B(() => h(e(Ce))), Ee = /* @__PURE__ */ B(() => e(i)[e(Qe)]), Je = /* @__PURE__ */ B(() => e(Ce).base[e(Qe)]);
          var ot = xy(), yt = f(ot), Ie = f(yt), Ze = v(Ie), pe = f(Ze), be = v(yt, 2), Te = f(be), je = v(be, 2);
          St(je, 17, () => o, ja, (le, te) => {
            var Ae = /* @__PURE__ */ B(() => cs(e(te), 3));
            let De = () => e(Ae)[0], ct = () => e(Ae)[1], xt = () => e(Ae)[2];
            const He = /* @__PURE__ */ B(() => e(Ee)[De()] !== e(Je)[De()]);
            var Le = yy();
            let ut;
            var mt = f(Le), Mt = f(mt), vt = v(mt, 2), J = v(vt, 2), xe = v(J, 2);
            Ve(xe, ct, () => e(He), () => () => g({
              [e(Qe)]: { ...e(Ee), [De()]: e(Je)[De()] }
            })), I(() => {
              ut = Ye(Le, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), N(Mt, ct()), ge(vt, "max", xt()), ge(vt, "step", xt() === 1 ? 0.01 : 1), ge(vt, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""}`), hr(vt, e(Ee)[De()]), ge(J, "max", xt()), ge(J, "step", xt() === 1 ? 0.01 : 1), ge(J, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""} value`), hr(J, e(Ee)[De()]);
            }), X("input", vt, (Be) => g({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), X("input", J, (Be) => g({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), b(le, Le);
          });
          var at = v(je, 2);
          let pt;
          var Rt = f(at);
          I(
            (le, te) => {
              N(Ie, `${s[e(Ce).dark].title ?? ""} `), N(pe, e(d)), N(Te, s[e(Ce).dark].note), pt = Vt(at, "", pt, le), N(Rt, te);
            },
            [
              () => ({ background: k(e(Ee)) }),
              () => k(e(Ee))
            ]
          ), b(Ke, ot);
        });
        var W = v(ue, 2), Y = v(f(W), 4);
        let $e;
        var ne = f(Y), Z = f(ne), fe = v(ne, 2);
        Ve(fe, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var Se = v(W, 2), ve = v(f(Se), 4);
        St(ve, 21, () => l, ja, (Ke, Ce) => {
          var Qe = /* @__PURE__ */ B(() => cs(e(Ce), 2));
          let Ee = () => e(Qe)[0], Je = () => e(Qe)[1];
          var ot = ky(), yt = f(ot), Ie = f(yt), Ze = v(yt);
          I(() => {
            N(Ie, Ee()), N(Ze, ` — ${Je() ?? ""}`);
          }), b(Ke, ot);
        });
        var he = v(Se, 2), ye = v(f(he), 4), We = f(ye), Q = v(We, 2), _e = v(Q, 2), ie = f(_e), me = v(ye, 2);
        I(() => {
          N(ce, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ye(Y, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== ts.blurEdge }), nh(Z, e(i).blurEdge), N(ie, e(u) ? "Copied" : "Copy"), hr(me, e(_));
        }), X("click", $, R), X("change", Z, (Ke) => g({ blurEdge: Ke.currentTarget.checked })), X("click", We, () => x(gr)), X("click", Q, () => x(ts)), X("click", _e, C);
      }
      b(H, G);
    };
    K(E, (H) => {
      e(c) && H(F);
    });
  }
  I(() => {
    T = Ye(D, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ge(O, "title", e(c) ? "Fold away" : "Open"), N(L, e(c) ? "–" : "+");
  }), hd("innerWidth", (H) => p(m, H, !0)), X("click", O, () => p(c, !e(c))), b(n, D), jt();
}
qt(["click", "input", "change"]);
function Bl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Ty(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Ay(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Ry = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Py = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), zy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Oy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Cy = /* @__PURE__ */ M("<h2> </h2>"), Ly = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Ny = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Iy = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Dy = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), jy = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Fy = /* @__PURE__ */ M("<!> <!> <!>", 1), By = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Hy = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), qy = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Wy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Uy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Yy = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Ky = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Gy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Xy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Vy = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Jy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Zy = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Qy = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function $y(n, t) {
  Dt(t, !0);
  const a = location.pathname === "/tune", r = new Qp("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ B(() => r.current ? P0 : jm);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(Ut([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(null), _ = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(!1), R = /* @__PURE__ */ V(!1), C = /* @__PURE__ */ V(!1), D = /* @__PURE__ */ V(Ut({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(null), O = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(0);
  function E() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let F = /* @__PURE__ */ V(null), H = /* @__PURE__ */ V(Ut(E())), G = /* @__PURE__ */ V("newest");
  const U = /* @__PURE__ */ B(() => e(G) === "newest" || e(G) === "oldest");
  let oe = /* @__PURE__ */ V(Ut(
    b1()
    // how much each style counts in Best photos, remembered too
  ));
  const ce = /* @__PURE__ */ B(() => e(F)?.mix?.sorts.includes(e(G)) ? e(F).mix.groups : null);
  let $ = /* @__PURE__ */ V(Ut(
    yg()
    // "above" their days, "beside" them, or "off"
  )), ee = /* @__PURE__ */ V(Ut(Ub())), ue = /* @__PURE__ */ V(Ut(
    lm()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(null), ne = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(null), fe = /* @__PURE__ */ V(Ut({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ B(() => e(ne) ? e(Z) : e(Y)), ve = /* @__PURE__ */ B(() => e(ne) ? e(fe) : e(D)), he = /* @__PURE__ */ B(() => e(o) === "grid" && !e(ne) && e(D).total === null ? e(z) : null);
  let ye = /* @__PURE__ */ V(null), We = /* @__PURE__ */ V(!1), Q = /* @__PURE__ */ V(Ut([])), _e = /* @__PURE__ */ V(null), ie = null;
  const me = /* @__PURE__ */ B(() => Sc[e(l)]), Ve = /* @__PURE__ */ B(() => e(me).table !== !1), $e = /* @__PURE__ */ B(() => e(Ve) || e(me).tree === !0), Ke = /* @__PURE__ */ B(() => e(me).sheet !== !1 && (e(d) !== null || !e($e))), Ce = /* @__PURE__ */ B(() => ({
    sort: e(G),
    ...e(ce) && { mix: Ac(Tc(e(oe), e(ce))) },
    ...Object.fromEntries(Object.entries(e(H)).filter(([, P]) => P.length > 0))
  })), Qe = /* @__PURE__ */ B(() => ({ ...e(Ce), ...Fl(e(ee)) })), Ee = /* @__PURE__ */ B(() => e(H).kind?.length ? { kind: e(H).kind } : {}), Je = /* @__PURE__ */ B(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ee) })), ot = /* @__PURE__ */ B(() => ({ ...e(Je), ...Fl(e(ee)) })), yt = /* @__PURE__ */ B(() => e(ee).on ? "deck" : "plain"), Ie = /* @__PURE__ */ B(() => e(Q).map((P) => P.key)), Ze = /* @__PURE__ */ B(() => x_(e(Q))), pe = /* @__PURE__ */ B(() => cf(e(ee)));
  zt(() => {
    e(pe), pn(() => {
      p(Q, [], !0), e(
        O
        // it would bring back stacks that are gone
      )?.undo && p(O, null);
    });
  }), zt(() => {
    e(Qe), pn(() => {
      p(_e, null);
    });
  });
  const be = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ B(() => be(e(Ce))), je = /* @__PURE__ */ B(() => be(e(Qe))), at = /* @__PURE__ */ B(() => e(me).rule === !1 || e(m).size === 0 ? [] : e(c).filter((P) => e(m).has(P.key)).map((P) => e(me).toRule(P, e(i))).filter((P) => P && Pd(e(w)?.rules ?? [], P) !== "exclude")), pt = /* @__PURE__ */ B(() => (e(w)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Rt = Uh();
  function le(P, de = null) {
    const { text: Re, again: dt, soon: Lt } = V0(P, gn);
    if (gn && de && dt && e(o) === "grid" && !e(ne) && e(D).total === null) {
      const an = String(P).includes("/api/") ? "Your photos did not load" : Re;
      p(
        z,
        {
          text: an,
          soon: Lt,
          retries: new Set(e(z)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(T)?.retries);
    de && dt && cn.add(de), p(T, { text: Re, retries: cn }, !0);
  }
  function te() {
    const { retries: P } = e(T);
    p(T, null);
    for (const de of P) de();
  }
  function Ae() {
    for (const P of e(z).retries) P();
  }
  zt(() => {
    if (!e(he)?.soon) return;
    const P = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, de = null) {
    try {
      return e(T)?.retries.size || p(T, null), await P();
    } catch (Re) {
      return le(Re, de), null;
    }
  }
  function ct(P, { undo: de = null } = {}) {
    p(O, { text: P, undo: de }, !0);
  }
  const xt = () => e(Se)?.refresh();
  async function He(P) {
    const de = await P;
    return e(T)?.retries.has(xt) && p(T, null), de;
  }
  function Le({ error: P, ...de }) {
    return P && le(P, xt), de;
  }
  const ut = yd(
    () => {
      p(S, !0), De(async () => {
        const P = e(d), de = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await Rt(() => Yt.counts(P, de));
        Re || (p(w, dt, !0), p(k, P, !0));
      }).finally(() => {
        p(S, !1);
      });
    },
    220
  );
  async function mt() {
    p(_, "loading");
    const P = await De(() => Yt.files());
    p(_, P, !0), p(x, !1), p(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Mt(P = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      p(c, [], !0);
      return;
    }
    p(C, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (de.live = "1");
    const Re = await De(() => Yt.screen(e(me).name, de));
    p(c, Re?.rows ?? [], !0), p(C, !1);
  }
  let vt = !1;
  zt(() => {
    e(l), e(o), pn(() => {
      p(u, null), p(d, null), p(i, null), wt(), e(o) === "triage" && (Mt(), ut.now(), vt || (vt = !0, mt()));
    });
  }), zt(() => {
    e(i), pn(() => {
      e(o) === "triage" && (wt(), Mt());
    });
  });
  async function J() {
    await De(
      async () => {
        p(F, await Yt.facets(), !0);
      },
      J
    );
  }
  wn(J), zt(() => {
    if (!e(F)) return;
    const P = e(F).stacking?.levels ?? [];
    pn(() => {
      const de = Yb(e(ee), P);
      de !== e(ee) && p(ee, vu(de), !0);
    });
  });
  function xe(P, de) {
    p(H, { ...e(H), [P]: de }, !0);
  }
  function Be(P) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        p(u, P.key, !0), p(
          d,
          {
            ...e(me).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), p(i, P.key, !0), ut();
        return;
      }
      p(u, P.key, !0), p(
        d,
        {
          ...e(me).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function et(P, de, Re) {
    const dt = new Set(e(m)), Lt = !dt.has(P.key), cn = Re && e(h) !== null ? e(c).findIndex((ln) => ln.key === e(h)) : -1, [an, rn] = cn < 0 ? [de, de] : cn < de ? [cn, de] : [de, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(c)[ln].key) : dt.delete(e(c)[ln].key);
    p(m, dt, !0), p(h, P.key, !0);
  }
  function wt() {
    p(m, /* @__PURE__ */ new Set(), !0), p(h, null);
  }
  function _t(P) {
    p(d, P, !0), p(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(P = !1) {
    p(d, null), p(u, null), P && p(i, null), ut.now();
  }
  async function Tt() {
    p(
      x,
      !0
      // the distinct-content number now says so on its face
    ), yi(L), await Mt(), ut.now();
  }
  async function Ne() {
    if (!e(d)) return;
    p(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, de = await De(() => Yt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      P
    ));
    p(R, !1), de && (p(d, null), p(u, null), await Tt());
  }
  async function gt() {
    const P = e(at);
    if (!P.length) {
      wt();
      return;
    }
    p(R, !0);
    for (const de of P)
      if (!await De(() => Yt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    p(R, !1), wt(), p(d, null), p(u, null), await Tt();
  }
  async function Nt(P) {
    if (!P || Di(e(pt), P)) return;
    p(R, !0);
    const de = await De(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    p(R, !1), de && await Tt();
  }
  const Pt = (P) => Nt(Rd(P.p ?? "")), kt = (P) => Nt(P.key);
  async function ke(P) {
    p(R, !0), await De(() => Yt.deleteRule(P.id)), p(R, !1), await Tt();
  }
  async function Oe(P, de) {
    p(R, !0), await De(() => Yt.moveRule(P.id, de)), p(R, !1), await Tt();
  }
  async function Ge() {
    await De(async () => {
      p(F, await Yt.facets(), !0);
    });
  }
  async function Pe(P, de) {
    const Re = await De(() => Yt.override(P.s, de));
    return Re ? (p(x, !0), ut(), Re.decision) : P.o ?? null;
  }
  let rt = /* @__PURE__ */ V(null);
  const it = 15e3;
  let tt = !1;
  const bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = gn && Y0() && (bt || navigator.serviceWorker.controller) ? K0({
    onState: (P) => p(rt, P, !0),
    onSaid: ht,
    views: Ft
  }) : null;
  function Ft() {
    const P = Fl(e(ee)), de = (Re) => ({
      sort: Re,
      ...e(F)?.mix?.sorts.includes(Re) && { mix: Ac(Tc(e(oe), e(F).mix.groups)) }
    });
    return [
      () => ti("/api/facets"),
      ...[
        { ...de("newest"), ...P },
        { ...de("oldest"), ...P },
        { ...de("best"), ...P },
        ...e(ee).on ? [de("newest")] : []
      ].map((Re) => (dt) => ti("/api/photos", kn(Re, dt)))
    ];
  }
  function ht({ signedOut: P, released: de, changed: Re }) {
    P ? location.replace("/login") : de && performance.now() < it && !e(W) && !e(ye) && !e(We) && !e(ne) && !window.scrollY ? location.reload() : Re && (tt = !0, At());
  }
  async function At() {
    !tt || e(W) || (tt = !1, e(ne) && e(Y)?.refresh(), e(Se)?.refresh(), p(F, await Yt.facets().catch(() => null) ?? e(F), !0));
  }
  zt(() => {
    e(W) || pn(At);
  });
  let Ht = !1;
  zt(() => {
    Ht || !Bt || !e(F) || e(D).total === null || (Ht = !0, Bt.start(bt).catch(() => {
    }));
  });
  async function Wt() {
    const P = !!Bt?.halt();
    await De(() => Yt.signOut(P)) === null && Bt?.resume();
  }
  const kn = (P, de) => ({ limit: de ? 1e3 : 200, ...P, ...de || {} });
  async function _n(P) {
    if (e(o) !== "grid") return Yt.page(e(d), P);
    const de = e(je), Re = await He(Yt.photos(kn(e(Qe), P)));
    return e(Q).length && de === e(je) && p(Q, b_(e(Q), Re.photos.map(ys)), !0), Re;
  }
  const Jn = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function In(P, de, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e(ne)) {
        if (dt && e(_e) !== null) {
          const Lt = e(Y)?.itemsBetween(e(_e), Re) ?? [];
          p(Q, Ll(e(Q), Lt.map(ys), !Zt(P)), !0);
        } else
          p(Q, Wc(e(Q), ys(P)), !0);
        p(_e, Re, !0);
        return;
      }
      Jt(P, de, Re);
      return;
    }
    De(() => Yt.revealOrigin(P.id));
  }
  function Jt(P, de, Re) {
    p(
      W,
      {
        name: P.k ?? null,
        frames: Jn(P),
        cover: P.id,
        origin: de && Db(de),
        prints: de ? jb(de) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Zt = (P) => e(Q).some((de) => de.key === al(P));
  function Sn(P, de) {
    ie = {
      from: e(Q),
      adding: P === null || !Zt(P)
    }, de !== null && p(_e, de, !0);
  }
  function Wa(P) {
    p(Q, Ll(ie.from, P.map(ys), ie.adding), !0);
  }
  function un() {
    ie = null;
  }
  function en() {
    p(Q, [], !0), p(_e, null);
  }
  function tn() {
    const P = e(Q);
    en(), !(P.length < 2) && ct("Selection cleared", {
      undo: () => {
        p(We, !0), p(Q, P, !0);
      }
    });
  }
  function na(P, de) {
    p(We, !0), p(Q, Wc(e(Q), ys(P)), !0), p(_e, de, !0);
  }
  async function aa(P, de = !1) {
    const Re = e(je), { from: dt, items: Lt } = await e(Y)?.dayAround(P) ?? { from: P, items: [] };
    !Lt.length || Re !== e(je) || (p(We, !0), p(Q, Ll(e(Q), Lt.map(ys), de || !Lt.every(Zt)), !0), p(_e, dt, !0));
  }
  function bn(P, de) {
    e(We) ? aa(de) : P && Et({ day: P }, de);
  }
  const ca = /* @__PURE__ */ B(() => e(W) !== null && Bl(e(W).at, -1, e(ve).count, e(ve).exhausted) !== null), ar = /* @__PURE__ */ B(() => e(W) !== null && Bl(e(W).at, 1, e(ve).count, e(ve).exhausted) !== null), Kn = 120;
  let Fe = !1, wa = 0;
  async function jr(P, de = !1) {
    const Re = performance.now();
    if (!e(W) || Fe || de && Re - wa < Kn) return;
    const dt = Bl(e(W).at, P, e(ve).count, e(ve).exhausted);
    if (dt !== null) {
      wa = Re, Fe = !0;
      try {
        const Lt = await e(Se)?.walkTo(dt);
        if (!Lt || !e(W)) return;
        Jt(Lt.item, Lt.tile, dt), e(W).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const P = e(W)?.at;
    if (P === void 0 || gn && !e(W).still) return;
    const de = setTimeout(
      () => {
        for (const Re of [P + 1, P - 1]) {
          const dt = Re >= 0 && Re < e(ve).count ? e(Se)?.tileAt(Re)?.item : null;
          dt && !(gn && dt.m) && (new Image().src = Jo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Fr() {
    const P = e(W)?.at ?? null;
    p(W, null), await Nr(), P !== null && e(Se)?.focusTile(P);
  }
  function kr(P) {
    De(() => Yt.revealPhoto(P.id));
  }
  let ua = /* @__PURE__ */ V(!1);
  const Br = (P) => Sr(() => Yt.fixStack(P));
  async function Sr(P) {
    if (e(ua)) return !1;
    p(ua, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      p(ua, !1);
    }
  }
  async function rr(P, de) {
    const { frames: Re, cover: dt, taken: Lt } = e(W), cn = P === "cover" ? fw(Re, de) : P === "remove" ? vw(de) : hw(Re, Lt);
    if (!await Br(cn)) return;
    ct(P === "reset" && Re.length === 1 ? "Put back in its stack" : Hr[P]);
    const an = P === "remove" ? Re.filter((ln) => ln.id !== de.id) : Re, rn = P === "cover" ? de : an.find((ln) => ln.id === dt) ?? an[0];
    await ms(rn) && (e(W).taken = P === "remove" ? [...Lt, de.s] : P === "reset" ? [] : Lt);
  }
  async function ms(P) {
    if (!e(W)) return !1;
    const de = P ? await e(Se)?.indexOf(P.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if (de < 0)
      return p(W, null), !1;
    const { item: Re, tile: dt } = e(Se).tileAt(de);
    return Jt(Re, dt, de), e(W).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ B(() => e(H).kind?.includes(qr) ?? !1);
  async function Wr(P, de) {
    if (!await Sr(() => Yt.takeOut(P, de))) return !1;
    ct(`${ft(P.length)} ${P.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Wr(P, !de) }), await J();
    const Re = e(F)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Re.some((dt) => dt.value === qr) && xe("kind", []), !0;
  }
  async function Ys() {
    await Wr(e(Q).flatMap((P) => P.shas), !e(sr)) && en();
  }
  async function Ur(P) {
    const { frames: de, cover: Re } = e(W);
    if (!await Wr([P.s], !e(sr))) return;
    const dt = de.filter((Lt) => Lt.id !== P.id);
    await ms(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Ua = /* @__PURE__ */ V([]), Sa = !1;
  const Yr = /* @__PURE__ */ B(() => Ty(e(Q).length ? e(Ua) : [], e(H)));
  zt(() => {
    e(Q), (!gn || ls) && pn(da);
  });
  async function da() {
    if (Sa) return;
    Sa = !0;
    let P = null;
    try {
      for (; P !== e(Q); )
        P = e(Q), p(Ua, P.length ? (await Yt.whoIn(P.flatMap((de) => de.shas))).people : []);
    } catch {
      p(Ua, []);
    } finally {
      Sa = !1;
    }
  }
  async function Mr({ id: P, name: de }) {
    const Re = e(Q).flatMap((an) => an.shas);
    let dt;
    if (!await Sr(async () => dt = await Yt.notIn(P, Re))) return;
    en(), ct(`${de} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(P, de, Re, dt) }), await J();
    const Lt = e(F)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = Ay(e(H), Lt.map((an) => an.value));
    cn && xe("person", cn);
  }
  async function Kr(P, de, Re, dt) {
    await Sr(() => Yt.undoNotIn(dt.undo)) && (ct(`${de} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Yt.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === P)?.photos >= dt.photos) break;
        Lt = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Lt && await e(Se)?.refresh();
    }), await J());
  }
  async function Gr() {
    const [P] = e(Q)[0].ids, { photos: de } = e(Ze);
    if (!await Br(dw(e(Q)))) return;
    en(), ct(`Stacked ${ft(de)} photos`);
    const Re = await e(Y)?.indexOf(P) ?? -1;
    Re >= 0 && e(Y).flash(Re);
  }
  function nn(P, de, Re, dt, Lt) {
    p(ye, { item: P, tile: de, at: Re, x: dt, y: Lt }, !0);
  }
  function Na() {
    const P = e(ye)?.at ?? null;
    p(ye, null), P !== null && e(Se)?.focusTile(P);
  }
  function Zn({ item: P, tile: de, at: Re }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => Jt(P, de, Re)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => Et({ photo: P.id }, Re)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => kr(P) }],
      ...e(ne) ? [] : [
        {
          label: Zt(P) ? "Deselect" : "Select",
          run: () => na(P, Re)
        }
      ],
      ...e(We) && !e(ne) && e(U) && e($) !== "off" ? [{ label: "Select whole day", run: () => aa(Re, !0) }] : []
    ];
  }
  const Ya = (P) => Yt.day({ photo: P, ...e(Ee) }).catch(() => null), ae = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, de) {
    const Re = await De(() => Yt.day({ ...P, ...e(Ee) }), de);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let qe = null;
  async function Et(P, de) {
    const Re = await ze(P, () => Et(P, de));
    if (!Re || e(ne)) return;
    const dt = P.photo ?? null;
    p(W, null), qe = de, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ae(Re.day)), p(ne, { ...Re, photo: dt }, !0);
  }
  async function It(P) {
    const de = await ze({ day: P }, () => It(P));
    !de || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", ae(de.day)), p(ne, { ...de, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), dn();
  }
  async function dn() {
    p(W, null), p(ye, null), e(ne) && (p(ne, null), await Nr(), qe !== null && e(Y)?.flash(qe), qe = null);
  }
  async function Dn() {
    const P = new URLSearchParams(location.search).get("day"), de = P ? await ze({ day: P }, Dn) : null;
    if (!de) {
      dn();
      return;
    }
    p(W, null), p(ye, null), p(ne, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  wn(Dn), zt(() => {
    const P = e(ne)?.photo, de = e(Z);
    !P || !de || pn(async () => {
      const Re = await de.indexOf(P);
      Re < 0 || e(ne)?.photo !== P || (await de.walkTo(Re), de.flash(Re));
    });
  });
  const or = (P) => He(Yt.photos({ limit: 500, ...e(ot), ...P || {} }));
  async function Xr() {
    const { photos: P } = e(Ze);
    try {
      await navigator.clipboard.writeText(S_(
        {
          stacking: e(ee),
          sort: e(G),
          filters: e(H)
        },
        e(Q)
      )), ct(`Copied the ${P === 1 ? "id" : "ids"} of ${ft(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      p(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function fa(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(W) || e(ye) || document.querySelector(".popover") || (e(ne) ? Xt() : e(Q).length ? tn() : p(We, !1));
  }
  zt(() => {
    document.title = e(ne) ? `${mr(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = Qy();
  Ot("popstate", mn, Dn), Ot("keydown", mn, fa, !0);
  var xn = Xe(vn);
  {
    var jn = (P) => {
      var de = zy(), Re = f(de);
      {
        var dt = (an) => {
          var rn = Ry();
          b(an, rn);
        }, Lt = (an) => {
          var rn = Py(), ln = Xe(rn), Qn = f(ln), hn = v(ln, 2);
          I(() => N(Qn, e(he).text)), X("click", hn, Ae), b(an, rn);
        };
        K(Re, (an) => {
          e(he).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = v(Re, 2);
      X("click", cn, Wt), b(P, de);
    }, lr = (P) => {
      var de = ea(), Re = Xe(de);
      {
        let dt = /* @__PURE__ */ B(() => e(U) ? e($) : null), Lt = /* @__PURE__ */ B(() => !gn && e(ee).on && e(Q).length > 1 ? Gr : null), cn = /* @__PURE__ */ B(() => ls ? Ys : null), an = /* @__PURE__ */ B(() => gn ? Wt : null), rn = /* @__PURE__ */ B(() => ls ? () => location.assign("/people") : null);
        Uv(Re, () => e(s), (ln, Qn) => {
          Qn(ln, {
            get facets() {
              return e(F);
            },
            get filters() {
              return e(H);
            },
            get sort() {
              return e(G);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(ee);
            },
            get total() {
              return e(ve).total;
            },
            get tiles() {
              return e(ve).tiles;
            },
            get stacked() {
              return e(ve).stacked;
            },
            get loading() {
              return e(ve).loading;
            },
            get day() {
              return e(ne);
            },
            onday: It,
            onleaveday: Xt,
            get selecting() {
              return e(We);
            },
            get selectedTally() {
              return e(Ze);
            },
            onfilter: xe,
            onsort: (hn) => p(G, hn, !0),
            get mixes() {
              return e(ce);
            },
            get mix() {
              return e(oe);
            },
            onmix: (hn) => p(oe, y1(hn), !0),
            ondates: (hn) => p($, xg(hn), !0),
            onstack: (hn) => p(ee, vu(hn), !0),
            get size() {
              return e(ue);
            },
            onzoom: (hn) => p(ue, im(hn), !0),
            onclear: () => p(H, {}, !0),
            onselecting: (hn) => {
              p(We, hn, !0), hn || tn();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(sr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Mr,
            get fixing() {
              return e(ua);
            },
            ondeselect: tn,
            ontriage: () => p(o, "triage"),
            get onsignout() {
              return e(an);
            },
            get onpeople() {
              return e(rn);
            },
            get keeping() {
              return e(rt);
            },
            onkeep: (hn) => Bt.keep(hn),
            onlookkeep: () => Bt.look()
          });
        });
      }
      b(P, de);
    };
    K(xn, (P) => {
      e(he) ? P(jn) : e(o) === "grid" && P(lr, 1);
    });
  }
  var Vr = v(xn, 2);
  {
    var Ks = (P) => {
      Ey(P, {});
    };
    K(Vr, (P) => {
      a && P(Ks);
    });
  }
  var Er = v(Vr, 2);
  let Ma;
  var y = f(Er);
  {
    var A = (P) => {
      var de = By(), Re = f(de), dt = v(Re, 4);
      St(dt, 21, () => Sc, ja, (Mn, Bn, Ga) => {
        var yn = Oy();
        let va;
        var Ia = f(yn), ir = f(Ia), Hn = v(Ia, 1, !0);
        I(() => {
          va = Ye(yn, 1, "nav svelte-1n46o8q", null, va, { on: Ga === e(l) }), ge(yn, "aria-current", Ga === e(l) ? "page" : void 0), N(ir, e(Bn).id), N(Hn, e(Bn).title);
        }), X("click", yn, () => p(l, Ga, !0)), b(Mn, yn);
      });
      var Lt = v(dt, 2);
      {
        var cn = (Mn) => {
          var Bn = Cy(), Ga = f(Bn);
          I(() => N(Ga, e(me).picker)), b(Mn, Bn);
        };
        K(Lt, (Mn) => {
          e(me).picker && Mn(cn);
        });
      }
      var an = v(Lt, 2);
      {
        var rn = (Mn) => {
          var Bn = Fy(), Ga = Xe(Bn);
          {
            var yn = (Hn) => {
              var ra = Dy(), sa = f(ra);
              {
                var Da = (Va) => {
                  var Ja = Ly(), oa = Xe(Ja), Za = /* @__PURE__ */ B(() => lt.bind(null, !0)), Vs = v(oa, 2), Js = f(Vs);
                  I(() => N(Js, `in ${e(i) ?? ""}`)), X("click", oa, function(...Zs) {
                    e(Za)?.apply(this, Zs);
                  }), b(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = Iy(), oa = Xe(Ja), Za = f(oa), Vs = v(oa, 2);
                  {
                    var Js = (Zs) => {
                      var pf = Ny();
                      b(Zs, pf);
                    };
                    K(Vs, (Zs) => {
                      e(c)[0]?.scope === "whole inventory" && Zs(Js);
                    });
                  }
                  I(() => N(Za, e(me).relive)), X("click", oa, () => Mt(!0)), b(Va, Ja);
                };
                K(sa, (Va) => {
                  e(me).drill && e(i) ? Va(Da) : Va(Xa, -1);
                });
              }
              b(Hn, ra);
            };
            K(Ga, (Hn) => {
              (e(me).drill && e(i) || e(me).relive) && Hn(yn);
            });
          }
          var va = v(Ga, 2);
          {
            var Ia = (Hn) => {
              var ra = jy();
              b(Hn, ra);
            };
            K(va, (Hn) => {
              e(C) && Hn(Ia);
            });
          }
          var ir = v(va, 2);
          {
            let Hn = /* @__PURE__ */ B(() => e(w)?.rules ?? []);
            ty(ir, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(me);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(m);
              },
              get rules() {
                return e(Hn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: et
            });
          }
          b(Mn, Bn);
        };
        K(an, (Mn) => {
          e(Ve) && Mn(rn);
        });
      }
      var ln = v(an, 2);
      {
        var Qn = (Mn) => {
          my(Mn, {
            get root() {
              return Fs;
            },
            get version() {
              return e(L);
            },
            get excludedDirs() {
              return e(pt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(R);
            },
            onload: (Bn) => De(() => Yt.tree(Bn)),
            onpick: Be,
            onexclude: kt
          });
        };
        K(ln, (Mn) => {
          e(me).tree && Mn(Qn);
        });
      }
      var hn = v(ln, 2);
      {
        let Mn = /* @__PURE__ */ B(() => e(w)?.rules ?? []), Bn = /* @__PURE__ */ B(() => e(w)?.unmatched ?? null);
        __(hn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(R);
          },
          ondelete: ke,
          onmove: Oe
        });
      }
      var Ka = v(hn, 2);
      u_(Ka, { oncomplete: Ge }), X("click", Re, () => p(o, "grid")), b(P, de);
    };
    K(y, (P) => {
      e(o) === "triage" && P(A);
    });
  }
  var j = v(y, 2), q = f(j);
  {
    var se = (P) => {
      var de = Ky(), Re = Xe(de), dt = f(Re), Lt = v(Re, 2), cn = f(Lt), an = v(Lt, 2);
      a1(an, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(_);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(S);
        },
        onfiles: mt
      });
      var rn = v(an, 2);
      {
        var ln = (yn) => {
          $w(yn, {});
        };
        K(rn, (yn) => {
          e(me).name === "dimensions" && yn(ln);
        });
      }
      var Qn = v(rn, 2);
      {
        var hn = (yn) => {
          var va = Hy(), Ia = f(va), ir = f(Ia), Hn = v(Ia, 2), ra = f(Hn);
          {
            var sa = (oa) => {
              var Za = fn("Already excluded.");
              b(oa, Za);
            }, Da = (oa) => {
              var Za = fn();
              I(
                (Vs, Js) => N(Za, `Saves ${Vs ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Js ?? ""}`),
                [
                  () => ft(e(at).length),
                  () => e(at).length < e(m).size ? ` ${ft(e(m).size - e(at).length)} already excluded.` : ""
                ]
              ), b(oa, Za);
            };
            K(ra, (oa) => {
              e(at).length ? oa(Da, -1) : oa(sa);
            });
          }
          var Xa = v(Hn, 2), Va = f(Xa), Ja = v(Xa, 2);
          I(
            (oa, Za) => {
              N(ir, `${oa ?? ""} ticked`), Xa.disabled = e(R) || !e(at).length, N(Va, Za), Ja.disabled = e(R);
            },
            [
              () => ft(e(m).size),
              () => e(R) ? "Saving…" : `Exclude ${ft(e(at).length)}`
            ]
          ), X("click", Xa, gt), X("click", Ja, wt), b(yn, va);
        };
        K(Qn, (yn) => {
          e(m).size && yn(hn);
        });
      }
      var Ka = v(Qn, 2);
      {
        let yn = /* @__PURE__ */ B(() => e(k) === e(d) ? e(w) : null);
        h_(Ka, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(yn);
          },
          get busy() {
            return e(S);
          },
          onedit: _t,
          onconfirm: Ne,
          onclear: lt
        });
      }
      var Mn = v(Ka, 2);
      {
        var Bn = (yn) => {
          var va = qy(), Ia = f(va), ir = f(Ia);
          {
            var Hn = (sa) => {
              var Da = fn("No kept files match.");
              b(sa, Da);
            }, ra = (sa) => {
              var Da = fn();
              I((Xa) => N(Da, `${Xa ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => ft(e(D).total ?? e(D).count)]), b(sa, Da);
            };
            K(ir, (sa) => {
              e(D).exhausted && !e(D).count ? sa(Hn) : sa(ra, -1);
            });
          }
          b(yn, va);
        }, Ga = (yn) => {
          var va = Yy(), Ia = f(va);
          {
            var ir = (ra) => {
              var sa = Wy();
              b(ra, sa);
            }, Hn = (ra) => {
              var sa = Uy(), Da = Xe(sa), Xa = f(Da), Va = v(Da, 2), Ja = f(Va);
              I(() => {
                N(Xa, `${e(me).prompt ?? ""} on the left`), N(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), b(ra, sa);
            };
            K(Ia, (ra) => {
              e(me).sheet === !1 ? ra(ir) : ra(Hn, -1);
            });
          }
          b(yn, va);
        };
        K(Mn, (yn) => {
          e(Ke) ? yn(Bn) : yn(Ga, -1);
        });
      }
      I(() => {
        N(dt, e(me).title), N(cn, e(me).blurb);
      }), b(P, de);
    };
    K(q, (P) => {
      e(o) === "triage" && P(se);
    });
  }
  var we = v(q, 2);
  {
    var Me = (P) => {
      var de = ea(), Re = Xe(de);
      go(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(o) === "grid" ? e(pe) : ""), cn = /* @__PURE__ */ B(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), an = /* @__PURE__ */ B(() => e(o) === "triage"), rn = /* @__PURE__ */ B(() => e(o) === "grid" && e(We)), ln = /* @__PURE__ */ B(() => e(o) === "grid" ? e(yt) : "plain"), Qn = /* @__PURE__ */ B(() => e(o) === "grid" ? e(ue) : void 0), hn = /* @__PURE__ */ B(() => !e(ne)), Ka = /* @__PURE__ */ B(() => e(o) === "grid" && e(U) ? e(G) : null), Mn = /* @__PURE__ */ B(() => e(o) === "grid" ? nn : null);
          Yn(
            du(dt, {
              get key() {
                return e(Te);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: _n,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(an);
              },
              get excludedDirs() {
                return e(pt);
              },
              get selecting() {
                return e(rn);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(ln);
              },
              get tall() {
                return e(Qn);
              },
              get active() {
                return e(hn);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e($);
              },
              onDay: bn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: In,
              onOverride: Pe,
              onExcludeFolder: Pt,
              onSweepStart: Sn,
              onSweepMove: Wa,
              onSweepEnd: un,
              onState: (Bn) => p(D, { ...e(D), ...Le(Bn) }, !0)
            }),
            (Bn) => p(Y, Bn, !0),
            () => e(Y)
          );
        }
      }), b(P, de);
    };
    K(we, (P) => {
      (e(Ke) || e(o) === "grid") && P(Me);
    });
  }
  var Ue = v(we, 2);
  {
    var st = (P) => {
      var de = Zy(), Re = f(de);
      {
        var dt = (rn) => {
          var ln = Gy(), Qn = v(Xe(ln), 2);
          X("click", Qn, Xt), b(rn, ln);
        }, Lt = (rn) => {
          var ln = Xy(), Qn = v(Xe(ln), 2);
          X("click", Qn, () => p(H, {}, !0)), b(rn, ln);
        }, cn = /* @__PURE__ */ B(() => Object.values(e(H)).some((rn) => rn.length)), an = (rn) => {
          var ln = Jy(), Qn = v(Xe(ln), 2);
          {
            var hn = (Ka) => {
              var Mn = Vy();
              X("click", Mn, () => location.assign("/add")), b(Ka, Mn);
            };
            K(Qn, (Ka) => {
              gn || Ka(hn);
            });
          }
          b(rn, ln);
        };
        K(Re, (rn) => {
          e(ne) ? rn(dt) : e(cn) ? rn(Lt, 1) : rn(an, -1);
        });
      }
      b(P, de);
    };
    K(Ue, (P) => {
      e(o) === "grid" && e(ve).total === 0 && !e(ve).loading && P(st);
    });
  }
  var nt = v(Ue, 2);
  {
    var Ct = (P) => {
      {
        let de = /* @__PURE__ */ B(() => JSON.stringify(e(Je)));
        Yn(
          du(P, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(pe);
            },
            fetchPage: or,
            get look() {
              return e(yt);
            },
            get tall() {
              return e(ue);
            },
            onMenu: nn,
            onActivate: In,
            onState: (Re) => p(fe, { ...e(fe), ...Le(Re) }, !0)
          }),
          (Re) => p(Z, Re, !0),
          () => e(Z)
        );
      }
    };
    K(nt, (P) => {
      e(ne) && P(Ct);
    });
  }
  var sn = v(Er, 2);
  {
    var _a = (P) => {
      {
        let de = /* @__PURE__ */ B(() => gn ? null : e(W).name), Re = /* @__PURE__ */ B(() => e(ne) ? null : (cn) => Et({ photo: cn }, e(W).at)), dt = /* @__PURE__ */ B(() => gn ? null : kr), Lt = /* @__PURE__ */ B(() => ls ? Ur : null);
        Xw(P, {
          get frames() {
            return e(W).frames;
          },
          get cover() {
            return e(W).cover;
          },
          get origin() {
            return e(W).origin;
          },
          get prints() {
            return e(W).prints;
          },
          get name() {
            return e(de);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(ua);
          },
          onfix: rr,
          caption: Ya,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(ca);
          },
          get forward() {
            return e(ar);
          },
          onstep: jr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(sr);
          },
          onclose: Fr
        });
      }
    };
    K(sn, (P) => {
      e(W) && P(_a);
    });
  }
  var ba = v(sn, 2);
  {
    var on = (P) => {
      {
        let de = /* @__PURE__ */ B(() => Zn(e(ye)));
        Ni(P, {
          get x() {
            return e(ye).x;
          },
          get y() {
            return e(ye).y;
          },
          get items() {
            return e(de);
          },
          onclose: Na
        });
      }
    };
    K(ba, (P) => {
      e(ye) && P(on);
    });
  }
  var Fn = v(ba, 2);
  let Gs;
  var Xs = f(Fn);
  {
    var vf = (P) => {
      {
        let de = /* @__PURE__ */ B(() => e(T)?.text), Re = /* @__PURE__ */ B(() => e(T)?.retries.size ? { label: "Try again", run: te } : null);
        hu(P, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Re);
          },
          onclose: () => p(T, null)
        });
      }
    };
    K(Xs, (P) => {
      e(T) && P(vf);
    });
  }
  var hf = v(Xs, 2);
  {
    var gf = (P) => {
      var de = ea(), Re = Xe(de);
      go(Re, () => e(O), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(O)?.text), cn = /* @__PURE__ */ B(() => e(O)?.undo ? { label: "Undo", run: e(O).undo } : null);
          hu(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => p(O, null)
          });
        }
      }), b(P, de);
    };
    K(hf, (P) => {
      e(O) && P(gf);
    });
  }
  I(() => {
    Ma = Ye(Er, 1, "shell", null, Ma, { bare: e(o) === "grid" }), Gs = Ye(Fn, 1, "status", null, Gs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(We) && !e(ne))
    });
  }), b(n, vn), jt();
}
qt(["click"]);
const No = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function gu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function e2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function pu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function t2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const n2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, mu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var a2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), r2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), s2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), o2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), l2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), i2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), c2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), u2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), d2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), f2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), v2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), h2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), g2 = /* @__PURE__ */ M("<button><!> <!></button>"), p2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), m2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), w2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), _2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), b2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), y2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), x2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function k2(n, t) {
  Dt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const pe = new URLSearchParams(location.search).get("list");
    return No.find((be) => be.list === pe) ?? No[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, m = /* @__PURE__ */ V(null), h = 0, w = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, _ = /* @__PURE__ */ V(!1), g = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V([]), S = /* @__PURE__ */ V(""), R = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const C = /* @__PURE__ */ B(() => e(g) || e(s).list === "rules");
  async function D(pe = !1) {
    if (pe && (e(c) || !e(l))) return;
    const be = pe ? h : ++h;
    p(c, !0), p(u, "");
    try {
      const Te = await Yt.out({ list: e(s).list, ...pe ? e(l) : {} });
      if (be !== h) return;
      p(o, pe ? [...e(o), ...Te.photos] : Te.photos), p(l, Te.next), Te.counts && p(i, Te.counts);
    } catch (Te) {
      be === h && p(u, Te.message, !0);
    } finally {
      be === h && p(c, !1);
    }
  }
  function T(pe) {
    history.replaceState(null, "", pe === No[0] ? "/out" : `/out?list=${pe.list}`), p(s, pe), p(o, []), p(l, null), d = null, p(x, []), H(), scrollTo(0, 0), D();
  }
  async function z(pe, be) {
    H();
    const Te = pe.shiftKey ? d : null;
    if (e(C)) {
      p(x, e2(e(x), gu(e(o), be, Te))), d = be;
      return;
    }
    const je = Te === null ? !e(o)[be].hidden : e(o)[Te].hidden, at = gu(e(o), be, Te);
    d = be;
    try {
      const pt = await Yt.hide(at, je);
      p(o, t2(e(o), pt.photos, pt.hidden)), p(i, { ...e(i), marked: pt.marked }), p(u, "");
    } catch (pt) {
      p(u, pt.message, !0);
    }
  }
  async function O(pe) {
    try {
      await navigator.clipboard.writeText(pe.join(`
`)), p(S, pe.length === 1 ? "ID copied" : `${ft(pe.length)} IDs copied`, !0), setTimeout(() => p(S, ""), 2e3);
    } catch (be) {
      p(u, be.message, !0);
    }
  }
  function L(pe) {
    p(g, pe, !0), p(x, []), d = null;
  }
  function E() {
    p(_, !1), H();
  }
  function F(pe, be) {
    if (pe.pointerType !== "mouse" || be.hidden && !e(_) || !be.th) return;
    const Te = pe.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const je = Te.right + 540 < document.documentElement.clientWidth;
        p(w, {
          src: pu(be, { large: !0, show: e(_) }),
          x: je ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function H() {
    clearTimeout(k), p(w, null);
  }
  wn(() => (document.title = "Triaged out", D(), H)), zt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const pe = new IntersectionObserver(([be]) => be.isIntersecting && D(!0), { rootMargin: "1200px" });
    return pe.observe(e(m)), () => pe.disconnect();
  });
  var G = x2();
  Ot("scroll", mn, H), Ot("blur", mn, E), Ot("visibilitychange", Ku, () => document.hidden && E());
  var U = Xe(G);
  Mo(U, { title: "Triaged out" });
  var oe = v(U, 2), ce = f(oe), $ = f(ce);
  St($, 17, () => No, (pe) => pe.list, (pe, be) => {
    var Te = r2(), je = f(Te), at = v(je);
    {
      var pt = (Rt) => {
        var le = a2(), te = f(le);
        I((Ae) => N(te, Ae), [() => ft(e(i)[e(be).list])]), b(Rt, le);
      };
      K(at, (Rt) => {
        e(i) && Rt(pt);
      });
    }
    I(() => {
      ge(Te, "aria-pressed", e(be) === e(s)), N(je, e(be).title);
    }), X("click", Te, () => T(e(be))), b(pe, Te);
  });
  var ee = v($, 2), ue = f(ee);
  {
    var W = (pe) => {
      var be = s2();
      I(() => ge(be, "aria-pressed", e(g))), X("click", be, () => L(!e(g))), b(pe, be);
    };
    K(ue, (pe) => {
      e(s).list !== "rules" && pe(W);
    });
  }
  var Y = v(ue, 2), ne = f(Y), Z = v(ce, 2), fe = f(Z), Se = v(fe);
  {
    var ve = (pe) => {
      var be = fn();
      I((Te) => N(be, `Another ${Te ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), b(pe, be);
    };
    K(Se, (pe) => {
      e(s).list === "rules" && e(i)?.no_preview && pe(ve);
    });
  }
  var he = v(Z, 2);
  {
    var ye = (pe) => {
      var be = o2();
      b(pe, be);
    }, We = (pe) => {
      var be = l2();
      b(pe, be);
    };
    K(he, (pe) => {
      e(C) ? pe(ye) : e(s).list === "picked" && pe(We, 1);
    });
  }
  var Q = v(he, 2);
  {
    var _e = (pe) => {
      var be = i2();
      b(pe, be);
    };
    K(Q, (pe) => {
      e(_) && pe(_e);
    });
  }
  var ie = v(Q, 2);
  {
    var me = (pe) => {
      var be = c2(), Te = f(be);
      I(() => N(Te, `That did not work: ${e(u) ?? ""}`)), b(pe, be);
    };
    K(ie, (pe) => {
      e(u) && pe(me);
    });
  }
  var Ve = v(ie, 2);
  St(Ve, 23, () => e(o), (pe) => pe.s, (pe, be, Te) => {
    var je = g2();
    let at, pt;
    var Rt = f(je);
    {
      var le = (He) => {
        var Le = u2(), ut = v(f(Le), 2);
        {
          var mt = (Mt) => {
            var vt = fn("Hidden from Claude");
            b(Mt, vt);
          };
          K(ut, (Mt) => {
            e(s).list !== "rules" && Mt(mt);
          });
        }
        b(He, Le);
      }, te = (He) => {
        var Le = f2(), ut = Xe(Le), mt = v(ut, 2);
        {
          var Mt = (vt) => {
            var J = d2();
            b(vt, J);
          };
          K(mt, (vt) => {
            e(be).hidden && e(s).list !== "rules" && vt(Mt);
          });
        }
        I((vt) => ge(ut, "src", vt), [() => pu(e(be), { show: e(_) })]), b(He, Le);
      }, Ae = (He) => {
        var Le = v2(), ut = f(Le);
        I(() => N(ut, e(be).name ?? "No preview")), b(He, Le);
      };
      K(Rt, (He) => {
        e(be).hidden && !e(_) ? He(le) : e(be).th ? He(te, 1) : He(Ae, -1);
      });
    }
    var De = v(Rt, 2);
    {
      var ct = (He) => {
        var Le = h2(), ut = f(Le);
        I((mt) => N(ut, mt), [() => mu(e(be))]), b(He, Le);
      }, xt = /* @__PURE__ */ B(() => mu(e(be)));
      K(De, (He) => {
        e(xt) && He(ct);
      });
    }
    I(
      (He, Le, ut) => {
        at = Ye(je, 1, "photo svelte-g686va", null, at, He), ge(je, "aria-pressed", Le), ge(je, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), ge(je, "title", e(be).name), pt = Vt(je, "", pt, ut);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(x).includes(e(be).s)
        }),
        () => e(C) ? e(x).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": n2(e(be)),
          "background-image": e(be).hidden && !e(_) && e(be).th ? `url(${Ii(e(be).th)})` : null
        })
      ]
    ), X("click", je, (He) => z(He, e(Te))), Ot("pointerenter", je, (He) => F(He, e(be))), Ot("pointerleave", je, H), X("contextmenu", je, (He) => {
      He.preventDefault(), H(), p(R, { x: He.clientX, y: He.clientY, s: e(be).s });
    }), b(pe, je);
  });
  var $e = v(Ve, 2);
  {
    var Ke = (pe) => {
      var be = p2();
      b(pe, be);
    }, Ce = (pe) => {
      var be = m2(), Te = f(be);
      I(() => N(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), b(pe, be);
    };
    K($e, (pe) => {
      e(c) ? pe(Ke) : !e(o).length && !e(u) && pe(Ce, 1);
    });
  }
  var Qe = v($e, 2);
  Yn(Qe, (pe) => p(m, pe), () => e(m));
  var Ee = v(oe, 2);
  {
    var Je = (pe) => {
      var be = ea(), Te = Xe(be);
      go(Te, () => e(R), (je) => {
        {
          let at = /* @__PURE__ */ B(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((pt) => () => O([pt]))(e(R).s)
            }
          ]);
          Ni(je, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => p(R, null)
          });
        }
      }), b(pe, be);
    };
    K(Ee, (pe) => {
      e(R) && pe(Je);
    });
  }
  var ot = v(Ee, 2);
  {
    var yt = (pe) => {
      var be = b2(), Te = f(be);
      {
        var je = (pt) => {
          var Rt = w2(), le = f(Rt);
          I(() => N(le, e(S))), b(pt, Rt);
        }, at = (pt) => {
          var Rt = _2(), le = Xe(Rt), te = f(le), Ae = v(le, 2), De = f(Ae), ct = v(Ae, 2);
          I(
            (xt) => {
              N(te, `${xt ?? ""} selected`), N(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(x).length)]
          ), X("click", Ae, () => O(e(x))), X("click", ct, () => p(x, [])), b(pt, Rt);
        };
        K(Te, (pt) => {
          e(S) ? pt(je) : pt(at, -1);
        });
      }
      b(pe, be);
    };
    K(ot, (pe) => {
      (e(x).length || e(S)) && pe(yt);
    });
  }
  var Ie = v(ot, 2);
  {
    var Ze = (pe) => {
      var be = y2();
      let Te;
      I(() => {
        ge(be, "src", e(w).src), Te = Vt(be, "", Te, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), b(pe, be);
    };
    K(Ie, (pe) => {
      e(w) && pe(Ze);
    });
  }
  I(() => {
    ge(Y, "aria-pressed", e(_)), N(ne, e(_) ? "Blur hidden photos" : "Show hidden photos"), N(fe, `${e(s).about ?? ""} `);
  }), X("click", Y, () => e(_) ? E() : p(_, !0)), b(n, G), jt();
}
qt(["click", "contextmenu"]);
var S2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), M2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), E2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function hi(n, t) {
  Dt(t, !0);
  let a = re(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(t, "onpress", 3, () => {
  }), s = re(t, "word", 3, "marked"), o = re(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(g, x) {
    if (g.pointerType !== "mouse") return;
    const S = g.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const R = S.right + 340 < document.documentElement.clientWidth;
        p(
          i,
          {
            s: x.s,
            x: R ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), p(i, null);
  }
  zt(() => () => clearTimeout(c));
  var m = E2();
  Ot("scroll", mn, d);
  var h = Xe(m);
  let w;
  St(h, 23, () => t.faces, (g) => g.id, (g, x, S) => {
    var R = S2();
    let C;
    var D = f(R);
    I(
      (T, z, O) => {
        ge(R, "aria-pressed", T), ge(R, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), C = Ye(R, 1, "svelte-1v0n1ex", null, C, O), ge(D, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), X("click", R, () => r()(e(x))), Ot("pointerenter", R, (T) => u(T, e(x))), Ot("pointerleave", R, d), b(g, R);
  });
  var k = v(h, 2);
  {
    var _ = (g) => {
      var x = M2();
      let S;
      I(
        (R) => {
          ge(x, "src", R), S = Vt(x, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), b(g, x);
    };
    K(k, (g) => {
      e(i) && g(_);
    });
  }
  I(() => w = Ye(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), b(n, m), jt();
}
qt(["click"]);
var T2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), A2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), R2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function wu(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(Ut(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      p(s, null), p(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      p(s, (await Yt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), $a(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Jh(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = R2(), u = f(c);
  St(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, z) => {
    var O = T2();
    I(() => ge(O, "src", `/f/${z ?? ""}`)), b(T, O);
  });
  var d = v(u, 2), m = f(d), h = v(m, 2), w = v(d, 2), k = f(w), _ = f(k), g = v(k, 2), x = f(g), S = v(g, 2), R = f(S), C = v(w, 2);
  {
    var D = (T) => {
      var z = A2(), O = f(z), L = f(O), E = v(O, 2);
      hi(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (F) => p(o, ni(e(o), F.id), !0)
      }), I((F) => N(L, F), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), b(T, z);
    };
    K(C, (T) => {
      e(s) && T(D);
    });
  }
  I(
    (T, z) => {
      ge(m, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ge(m, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, N(_, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ge(g, "aria-expanded", e(s) !== null), N(x, e(s) ? "Hide them" : "See them all"), S.disabled = a(), N(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ot("submit", d, i), gs(m, () => e(r), (T) => p(r, T)), X("click", g, l), X("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), b(n, c), jt();
}
qt(["click"]);
var P2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), z2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), O2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), C2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), _u = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), L2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), bu = /* @__PURE__ */ M("<button> </button>"), N2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), I2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), D2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), j2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function F2(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ V(Ut(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(!1);
  zt(() => {
    t.version;
    const U = t.person.id;
    let oe = !0;
    return Yt.faces({ person: U }).then(
      (ce) => {
        oe && (p(r, ce.faces), p(s, ce.wrong), p(o, mc(e(o), e(r)), !0), p(l, mc(e(l), e(s)), !0));
      },
      (ce) => oe && t.onfail(ce)
    ), () => oe = !1;
  });
  const d = /* @__PURE__ */ B(() => Qh(e(r) ?? [])), m = (U) => p(o, ni(e(o), U.id), !0);
  async function h(U) {
    await t.onanswer(U) && (p(o, /* @__PURE__ */ new Set(), !0), p(i, ""));
  }
  async function w(U) {
    U.preventDefault();
    const oe = $a(e(c));
    if (!oe || oe === t.person.name) return p(u, !1);
    const ce = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === oe.toLowerCase());
    ce && !confirm(`${ce.name} is already here. Make ${t.person.name} and ${ce.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: oe }) && p(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const _ = (U) => t.onanswer({ action: "yes", person: t.person.id, faces: U });
  var g = j2(), x = Xe(g), S = f(x);
  {
    var R = (U) => {
      var oe = P2(), ce = f(oe);
      cl(ce, !0);
      var $ = v(ce, 2), ee = v($, 2);
      I(() => $.disabled = a()), Ot("submit", oe, w), gs(ce, () => e(c), (ue) => p(c, ue)), X("click", ee, () => p(u, !1)), b(U, oe);
    }, C = (U) => {
      var oe = z2(), ce = Xe(oe), $ = f(ce), ee = v(ce, 2), ue = f(ee), W = v(ee, 2), Y = v(W, 2);
      I(
        (ne) => {
          N($, t.person.name), N(ue, `See ${ne ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), X("click", ee, () => location.assign(`/?person=${t.person.id}`)), X("click", W, () => (p(c, t.person.name, !0), p(u, !0))), X("click", Y, k), b(U, oe);
    };
    K(S, (U) => {
      e(u) ? U(R) : U(C, -1);
    });
  }
  var D = v(x, 2);
  {
    var T = (U) => {
      var oe = O2();
      b(U, oe);
    }, z = (U) => {
      var oe = C2(), ce = f(oe);
      I(() => N(ce, `No faces are ${t.person.name ?? ""}’s any more.`)), b(U, oe);
    }, O = (U) => {
      var oe = L2(), ce = Xe(oe), $ = f(ce);
      St($, 17, () => e(d), (ne) => ne.level, (ne, Z) => {
        var fe = _u(), Se = f(fe), ve = v(Se), he = f(ve);
        I(
          (ye) => {
            N(Se, `${e(Z).title ?? ""} `), N(he, ye);
          },
          [() => ft(e(Z).faces.length)]
        ), X("click", fe, () => document.getElementById(e(Z).level)?.scrollIntoView({ behavior: "smooth" })), b(ne, fe);
      });
      var ee = v($, 2);
      {
        var ue = (ne) => {
          var Z = _u(), fe = f(Z), Se = v(fe), ve = f(Se);
          I(
            (he) => {
              N(fe, `Not ${t.person.name ?? ""} `), N(ve, he);
            },
            [() => ft(e(s).length)]
          ), X("click", Z, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), b(ne, Z);
        };
        K(ee, (ne) => {
          e(s).length && ne(ue);
        });
      }
      var W = v(ce, 2), Y = f(W);
      I(() => N(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), b(U, oe);
    };
    K(D, (U) => {
      e(r) === null ? U(T) : e(d).length ? U(O, -1) : U(z, 1);
    });
  }
  var L = v(D, 2);
  St(L, 17, () => e(d), (U) => U.level, (U, oe) => {
    const ce = /* @__PURE__ */ B(() => e(oe).faces.filter((ve) => !e(o).has(ve.id)).map((ve) => ve.id));
    var $ = N2(), ee = f($), ue = f(ee), W = f(ue), Y = v(ue, 2);
    {
      var ne = (ve) => {
        var he = bu(), ye = f(he);
        I(() => {
          he.disabled = a() || !e(ce).length, N(ye, e(ce).length < e(oe).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", he, () => _(e(ce))), b(ve, he);
      };
      K(Y, (ve) => {
        e(oe).level !== "said" && ve(ne);
      });
    }
    var Z = v(ee, 2), fe = f(Z), Se = v(Z, 2);
    hi(Se, {
      get faces() {
        return e(oe).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: m
    }), I(() => {
      ge($, "id", e(oe).level), N(W, e(oe).title), N(fe, e(oe).about);
    }), b(U, $);
  });
  var E = v(L, 2);
  {
    var F = (U) => {
      var oe = I2(), ce = f(oe), $ = f(ce), ee = f($), ue = v($, 2);
      {
        var W = (fe) => {
          var Se = bu(), ve = f(Se);
          I(
            (he) => {
              Se.disabled = a(), N(ve, `${he ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", Se, () => _([...e(l)])), b(fe, Se);
        };
        K(ue, (fe) => {
          e(l).size && fe(W);
        });
      }
      var Y = v(ce, 2), ne = f(Y), Z = v(Y, 2);
      hi(Z, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (fe) => p(l, ni(e(l), fe.id), !0)
      }), I(() => {
        N(ee, `Not ${t.person.name ?? ""}`), N(ne, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), b(U, oe);
    };
    K(E, (U) => {
      e(s).length && U(F);
    });
  }
  var H = v(E, 2);
  {
    var G = (U) => {
      var oe = D2(), ce = f(oe), $ = f(ce), ee = v(ce, 2), ue = f(ee), W = v(ee, 2), Y = v(W, 2), ne = v(Y, 2);
      I(
        (Z, fe) => {
          N($, Z), ee.disabled = a(), N(ue, `Not ${t.person.name ?? ""}`), Y.disabled = fe;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Ot("submit", oe, (Z) => {
        Z.preventDefault(), $a(e(i)) && h({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), X("click", ee, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), gs(W, () => e(i), (Z) => p(i, Z)), X("click", ne, () => p(o, /* @__PURE__ */ new Set(), !0)), b(U, oe);
    };
    K(H, (U) => {
      e(o).size && U(G);
    });
  }
  b(n, g), jt();
}
qt(["click"]);
var B2 = /* @__PURE__ */ M("<option></option>"), H2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), q2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), W2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), U2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), Y2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), K2 = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), G2 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), X2 = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), V2 = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), J2 = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Z2 = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Q2 = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), $2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), ex = /* @__PURE__ */ M("<button>Show more</button>"), tx = /* @__PURE__ */ M("<button> </button>"), nx = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), ax = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function rx(n, t) {
  Dt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(Ut(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(Ut(pc)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const m = /* @__PURE__ */ B(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), h = /* @__PURE__ */ B(() => Vh(e(r)?.groups ?? [])), w = /* @__PURE__ */ B(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = ($) => p(s, $.message, !0);
  let _ = 0;
  async function g() {
    clearTimeout(_);
    try {
      p(r, await Yt.people()), yi(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (_ = setTimeout(g, 1200));
  }
  async function x($) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      const { person: ee } = await Yt.name($);
      return await g(), $.action === "rename" && S(ee, !0), !0;
    } catch (ee) {
      return k(ee), !1;
    } finally {
      p(o, !1);
    }
  }
  function S($, ee = !1) {
    const ue = $ ? `/people?who=${$}` : "/people";
    ee ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), p(i, $, !0), scrollTo(0, 0);
  }
  wn(() => {
    g();
    const $ = ({ data: ee }) => ee.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(_), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(m) ? `${e(m).name} · People` : "People";
  });
  var R = ax();
  Ot("popstate", mn, () => p(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var C = Xe(R);
  Mo(C, { title: "People" });
  var D = v(C, 2);
  St(D, 21, () => e(r)?.people ?? [], ($) => $.id, ($, ee) => {
    var ue = B2(), W = {};
    I(() => {
      W !== (W = e(ee).name) && (ue.value = (ue.__value = e(ee).name) ?? "");
    }), b($, ue);
  });
  var T = v(D, 2), z = f(T);
  {
    var O = ($) => {
      var ee = H2(), ue = f(ee);
      I(() => N(ue, `That did not work: ${e(s) ?? ""}`)), b($, ee);
    };
    K(z, ($) => {
      e(s) && $(O);
    });
  }
  var L = v(z, 2);
  {
    var E = ($) => {
      var ee = q2();
      b($, ee);
    };
    K(L, ($) => {
      e(r)?.failed && $(E);
    });
  }
  var F = v(L, 2);
  {
    var H = ($) => {
      var ee = ea(), ue = Xe(ee);
      {
        var W = (Y) => {
          var ne = W2();
          b(Y, ne);
        };
        K(ue, (Y) => {
          e(s) || Y(W);
        });
      }
      b($, ee);
    }, G = ($) => {
      var ee = U2();
      b($, ee);
    }, U = ($) => {
      var ee = Y2();
      b($, ee);
    }, oe = ($) => {
      var ee = K2(), ue = Xe(ee), W = v(ue, 2);
      go(W, () => e(m).id, (Y) => {
        F2(Y, {
          get person() {
            return e(m);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      }), X("click", ue, () => S(null)), b($, ee);
    }, ce = ($) => {
      var ee = nx(), ue = Xe(ee);
      {
        var W = (Ee) => {
          var Je = Z2();
          St(Je, 21, () => e(r).people, (ot) => ot.id, (ot, yt) => {
            var Ie = J2(), Ze = f(Ie);
            {
              var pe = (te) => {
                var Ae = G2();
                I(() => ge(Ae, "src", `/f/${e(yt).face ?? ""}`)), b(te, Ae);
              }, be = (te) => {
                var Ae = X2();
                b(te, Ae);
              };
              K(Ze, (te) => {
                e(yt).face ? te(pe) : te(be, -1);
              });
            }
            var Te = v(Ze, 2), je = f(Te), at = v(Te, 2), pt = f(at), Rt = v(at, 2);
            {
              var le = (te) => {
                var Ae = V2(), De = f(Ae);
                I((ct) => N(De, `${ct ?? ""} to check`), [() => ft(e(yt).unsure)]), b(te, Ae);
              };
              K(Rt, (te) => {
                e(yt).unsure && te(le);
              });
            }
            I(
              (te) => {
                N(je, e(yt).name), N(pt, `${te ?? ""} ${e(yt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(yt).photos)]
            ), X("click", Ie, () => S(e(yt).id)), b(ot, Ie);
          }), b(Ee, Je);
        };
        K(ue, (Ee) => {
          e(r).people.length && Ee(W);
        });
      }
      var Y = v(ue, 2);
      {
        var ne = (Ee) => {
          var Je = $2(), ot = v(f(Je), 4);
          St(ot, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Ze) => Ze.grp, (Ze, pe) => {
            wu(Ze, {
              get group() {
                return e(pe);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var yt = v(ot, 2);
          {
            var Ie = (Ze) => {
              var pe = Q2(), be = f(pe), Te = f(be);
              I((je) => N(Te, `Show all ${je ?? ""}`), [() => ft(e(h).pets.length)]), X("click", be, () => p(d, !0)), b(Ze, pe);
            };
            K(yt, (Ze) => {
              e(h).pets.length > a && !e(d) && Ze(Ie);
            });
          }
          b(Ee, Je);
        };
        K(Y, (Ee) => {
          e(h).pets.length && Ee(ne);
        });
      }
      var Z = v(Y, 2), fe = f(Z), Se = f(fe), ve = v(fe, 2), he = f(ve);
      {
        var ye = (Ee) => {
          var Je = fn("Finding more photos of the people you named…");
          b(Ee, Je);
        }, We = (Ee) => {
          var Je = fn();
          I((ot) => N(Je, `${ot ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), b(Ee, Je);
        }, Q = (Ee) => {
          var Je = fn("Everybody you seem to know has a name.");
          b(Ee, Je);
        };
        K(he, (Ee) => {
          e(r).matching ? Ee(ye) : e(h).likely.length ? Ee(We, 1) : Ee(Q, -1);
        });
      }
      var _e = v(he, 2);
      {
        var ie = (Ee) => {
          var Je = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          b(Ee, Je);
        };
        K(_e, (Ee) => {
          gn && Ee(ie);
        });
      }
      var me = v(ve, 2);
      St(me, 17, () => e(w).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Je) => {
        wu(Ee, {
          get group() {
            return e(Je);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var Ve = v(me, 2), $e = f(Ve);
      {
        var Ke = (Ee) => {
          var Je = ex();
          X("click", Je, () => p(c, e(c) + pc)), b(Ee, Je);
        };
        K($e, (Ee) => {
          e(w).length > e(c) && Ee(Ke);
        });
      }
      var Ce = v($e, 2);
      {
        var Qe = (Ee) => {
          var Je = tx(), ot = f(Je);
          I((yt) => N(ot, `Include ${yt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), X("click", Je, () => p(u, !0)), b(Ee, Je);
        };
        K(Ce, (Ee) => {
          e(h).others.length && !e(u) && Ee(Qe);
        });
      }
      I(() => N(Se, e(r).people.length ? "Who else is here" : "Who is here")), b($, ee);
    };
    K(F, ($) => {
      e(r) === null ? $(H) : !e(r).ready && gn ? $(G, 1) : e(r).ready ? e(m) ? $(oe, 3) : $(ce, -1) : $(U, 2);
    });
  }
  b(n, R), jt();
}
qt(["click"]);
Eh();
Ti();
const sx = { "/accounts": vg, "/add": Xp, "/people": rx, "/out": k2 };
Dv(sx[location.pathname] ?? $y, { target: document.getElementById("app") });
