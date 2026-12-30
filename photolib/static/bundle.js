var ol = Array.isArray, mf = Array.prototype.indexOf, Wo = Array.prototype.includes, ll = Array.from, wf = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, _f = Object.getOwnPropertyDescriptors, yu = Object.prototype, bf = Array.prototype, gi = Object.getPrototypeOf, Gi = Object.isExtensible;
function Ss(t) {
  return typeof t == "function";
}
const $t = () => {
};
function yf(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function xu() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function pi(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function cs(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const Un = 2, Cs = 4, il = 8, ku = 1 << 24, za = 16, Ca = 32, _r = 64, Hl = 128, Oa = 512, Ln = 1024, Nn = 2048, qa = 4096, ia = 8192, xa = 16384, ps = 32768, ql = 1 << 25, br = 65536, Uo = 1 << 17, xf = 1 << 18, Hs = 1 << 19, kf = 1 << 20, Qa = 1 << 25, vs = 65536, Yo = 1 << 21, As = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), Su = Symbol("legacy props"), Sf = Symbol(""), Mu = Symbol("attributes"), Wl = Symbol("class"), Ul = Symbol("style"), Yl = Symbol("text"), Io = Symbol("form reset"), wo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Mf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Eu(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ef() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Tf(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Af(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Rf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Pf(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Of(t) {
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
function Ru(t) {
  return t === this.v;
}
function $f(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function Pu(t) {
  return !$f(t, this.v);
}
const ev = [];
function Xi(t, n = !1, a = !1) {
  return Do(t, /* @__PURE__ */ new Map(), "", ev, null, a);
}
function Do(t, n, a, r, s = null, o = !1) {
  if (typeof t == "object" && t !== null) {
    var l = n.get(t);
    if (l !== void 0) return l;
    if (t instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(t)
    );
    if (t instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(t)
    );
    if (ol(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = Do(u, n, a, r, null, o));
      }
      return i;
    }
    if (gi(t) === yu) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Do(
          // @ts-expect-error
          t[d],
          n,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (t instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(t)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    t.toJSON == "function" && !o)
      return Do(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        n,
        a,
        r,
        // Associate the instance with the toJSON clone
        t
      );
  }
  if (t instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      t
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(t)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      t
    );
  }
}
let Xn = null;
function Ls(t) {
  Xn = t;
}
function Dt(t, n = !1, a) {
  Xn = {
    p: Xn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Gt
    ),
    l: null
  };
}
function jt(t) {
  var n = (
    /** @type {ComponentContext} */
    Xn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      Zu(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, Xn = n.p, t ?? /** @type {T} */
  {};
}
function zu() {
  return !0;
}
let ss = [];
function Ou() {
  var t = ss;
  ss = [], yf(t);
}
function Fa(t) {
  if (ss.length === 0 && !io) {
    var n = ss;
    queueMicrotask(() => {
      n === ss && Ou();
    });
  }
  ss.push(t);
}
function tv() {
  for (; ss.length > 0; )
    Ou();
}
function Cu(t) {
  var n = Gt;
  if (n === null)
    return Qt.f |= Or, t;
  if ((n.f & ps) === 0 && (n.f & Cs) === 0)
    throw t;
  Pr(t, n);
}
function Pr(t, n) {
  if (!(n !== null && (n.f & xa) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Hl) !== 0) {
        if ((n.f & ps) === 0)
          throw t;
        try {
          n.b.error(t);
          return;
        } catch (a) {
          t = a;
        }
      }
      n = n.parent;
    }
    throw t;
  }
}
const nv = -7169;
function An(t, n) {
  t.f = t.f & nv | n;
}
function mi(t) {
  (t.f & Oa) !== 0 || t.deps === null ? An(t, Ln) : An(t, qa);
}
function Lu(t) {
  if (t !== null)
    for (const n of t)
      (n.f & Un) === 0 || (n.f & vs) === 0 || (n.f ^= vs, Lu(
        /** @type {Derived} */
        n.deps
      ));
}
function Nu(t, n, a) {
  (t.f & Nn) !== 0 ? n.add(t) : (t.f & qa) !== 0 && a.add(t), Lu(t.deps), An(t, Ln);
}
let To = !1;
function av(t) {
  var n = To;
  try {
    return To = !1, [t(), To];
  } finally {
    To = n;
  }
}
function cl(t, n) {
  if (n) {
    const a = document.body;
    t.autofocus = !0, Fa(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Vi = !1;
function rv() {
  Vi || (Vi = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Io]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function sv(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  yo(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function nr(t) {
  var n = Qt, a = Gt;
  La(null), tr(null);
  try {
    return t();
  } finally {
    La(n), tr(a);
  }
}
function Iu(t, n, a, r = a) {
  t.addEventListener(n, () => nr(a));
  const s = (
    /** @type {any} */
    t[Io]
  );
  s ? t[Io] = () => {
    s(), r(!0);
  } : t[Io] = () => r(!0), rv();
}
function Du(t) {
  let n = 0, a = hs(0), r;
  return () => {
    xi() && (e(a), xo(() => (n === 0 && (r = pn(() => t(() => co(a)))), n += 1, () => {
      Fa(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, co(a));
      });
    })));
  };
}
var ov = br | Hs;
function lv(t, n, a, r) {
  new iv(t, n, a, r);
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
  constructor(n, a, r, s) {
    this.#e = n, this.#t = a, this.#l = (o) => {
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
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(n);
    Fa(s), a && (this.#i = Ra(() => {
      a(
        this.#e,
        () => n,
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
  #_(n) {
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
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        Pr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = Ra(() => n(this.#e)), Fa(() => {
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
        var n = this.#s = document.createDocumentFragment();
        Si(this.#o, n);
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
  #b(n) {
    this.is_pending = !1, n.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(n) {
    Nu(n, this.#f, this.#p);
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
  #h(n) {
    var a = Gt, r = Qt, s = Xn;
    tr(this.#r), La(this.#r), Ls(this.#r.ctx);
    try {
      return Lr.ensure(), n();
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
  #k(n, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(n, a);
      return;
    }
    this.#c += n, this.#c === 0 && (this.#b(a), this.#a && ds(this.#a, () => {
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
  update_pending_count(n, a) {
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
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
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    Kt?.is_fork ? (this.#o && Kt.skip_effect(this.#o), this.#a && Kt.skip_effect(this.#a), this.#i && Kt.skip_effect(this.#i), Kt.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (pa(this.#o), this.#o = null), this.#a && (pa(this.#a), this.#a = null), this.#i && (pa(this.#i), this.#i = null);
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
        s = this.transform_error(n);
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
function cv(t, n, a, r) {
  const s = vo;
  var o = t.filter((p) => !p.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), c = uv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        Pr(x, i);
      }
      Ko();
    }
  }
  var w = ju();
  if (a.length === 0) {
    u.then(() => d([])).finally(w);
    return;
  }
  function v() {
    Promise.all(a.map((p) => /* @__PURE__ */ dv(p))).then(d).catch((p) => Pr(p, i)).finally(w);
  }
  u ? u.then(() => {
    c(), v(), Ko();
  }) : v();
}
function uv() {
  var t = (
    /** @type {Effect} */
    Gt
  ), n = Qt, a = Xn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(t), La(n), Ls(a), o && (t.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Ko(t = !0) {
  tr(null), La(null), Ls(null), t && Kt?.deactivate();
}
function ju() {
  var t = (
    /** @type {Effect} */
    Gt
  ), n = t.b, a = (
    /** @type {Batch} */
    Kt
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function vo(t) {
  var n = Un | Nn;
  return Gt !== null && (Gt.f |= Hs), {
    ctx: Xn,
    deps: null,
    effects: null,
    equals: Ru,
    f: n,
    fn: t,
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
function dv(t, n, a) {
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
      Promise.resolve(t()).then(u.resolve, (p) => {
        p !== wo && u.reject(p);
      }).finally(Ko);
    } catch (p) {
      u.reject(p), Ko();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((c.f & ps) !== 0)
        var w = ju();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(to);
      else
        for (const p of i.values())
          p.reject(to);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (p, x = void 0) => {
      w?.(), i.delete(u), x !== to && (d.activate(), x ? (o.f |= Or, Ns(o, x)) : ((o.f & Or) !== 0 && (o.f ^= Or), Ns(o, p)), d.deactivate());
    };
    u.promise.then(v, (p) => v(null, p || "unknown"));
  }), yo(() => {
    for (const c of i)
      c.reject(to);
  }), new Promise((c) => {
    function u(d) {
      function w() {
        d === s ? c(o) : u(s);
      }
      d.then(w, w);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function F(t) {
  const n = /* @__PURE__ */ vo(t);
  return nd(n), n;
}
// @__NO_SIDE_EFFECTS__
function _o(t) {
  const n = /* @__PURE__ */ vo(t);
  return n.equals = Pu, n;
}
function fv(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      pa(
        /** @type {Effect} */
        n[a]
      );
  }
}
function wi(t) {
  var n, a = Gt, r = t.parent;
  if (!yr && r !== null && t.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ia)) !== 0)
    return Jf(), t.v;
  tr(r);
  try {
    t.f &= ~vs, fv(t), n = od(t);
  } finally {
    tr(a);
  }
  return n;
}
function Fu(t) {
  var n = wi(t);
  if (!t.equals(n) && (t.wv = rd(), (!Kt?.is_fork || t.deps === null) && (Kt !== null ? (Kt.capture(t, n, !0), Kl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    An(t, Ln);
    return;
  }
  yr || (Ba !== null ? (xi() || Kt?.is_fork) && Ba.set(t, n) : mi(t));
}
function vv(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && nr(() => {
        n.ac.abort(wo), n.ac = null;
      }), n.fn !== null && (n.teardown = $t), ho(n, 0), ki(n));
}
function Bu(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Is(n);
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
      for (var n = r, a = !1; n.parent !== null; ) {
        if (this.#f.has(n)) {
          a = !0;
          break;
        }
        n = n.parent;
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
  skip_effect(n) {
    this.#f.has(n) || this.#f.set(n, { d: [], m: [] }), this.#p.delete(n);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(n, a = (r) => this.schedule(r)) {
    var r = this.#f.get(n);
    if (r) {
      this.#f.delete(n);
      for (var s of r.d)
        An(s, Nn), a(s);
      for (s of r.m)
        An(s, qa), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, Ji++ > 1e3 && (this.#h(), pv());
    for (const c of this.#c)
      this.#u.delete(c), An(c, Nn), this.schedule(c);
    for (const c of this.#u)
      An(c, qa), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = Ms = [], r = [], s = jo = [];
    for (const c of n)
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
  #y(n, a, r) {
    n.f ^= Ln;
    for (var s = n.first; s !== null; ) {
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
    for (var n = this.#n; n !== null; ) {
      if (!n.is_fork) {
        for (const [a, [, r]] of this.current)
          if (n.current.has(a) && !r)
            return n;
      }
      n = n.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(n) {
    for (const [r, s] of n.current)
      !this.previous.has(r) && n.previous.has(r) && this.previous.set(r, n.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of n.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    n.async_deriveds.clear(), this.transfer_effects(n.#c, n.#u);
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
    this.oncommit(() => n.discard()), n.#h(), Kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var a = 0; a < n.length; a += 1)
      Nu(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== Cn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Or) === 0 && (this.current.set(n, [a, r]), Ba?.set(n, a)), this.is_fork || (n.v = a);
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
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(to);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #b() {
    for (let w = wl; w !== null; w = w.#t) {
      var n = w.id < this.id, a = [];
      for (const [v, [p, x]] of this.current) {
        if (w.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            w.current.get(v)[0]
          );
          if (n && p !== r)
            w.current.set(v, [p, x]);
          else
            continue;
        }
        a.push(v);
      }
      if (n)
        for (const [v, p] of this.async_deriveds) {
          const x = w.async_deriveds.get(v);
          x && p.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...w.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        w.current.get(v)[1]
      );
      if (!(!w.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          n && w.discard();
        else if (a.length > 0) {
          if (n)
            for (const v of this.#p)
              w.unskip_effect(v, (p) => {
                (p.f & (za | As)) !== 0 ? w.schedule(p) : w.#v([p]);
              });
          w.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Hu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...w.current].filter(([v, p]) => {
            const x = this.current.get(v);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (xa | ia | Uo)) === 0 && _i(v, u, i) && ((v.f & (As | za)) !== 0 ? (An(v, Nn), w.schedule(v)) : w.#c.add(v));
          if (w.#s.length > 0 && !w.#d) {
            w.apply();
            for (var d of w.#s)
              w.#y(d, [], []);
            w.#s = [];
          }
          w.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(n, a) {
    if (this.#o += 1, n) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(n, a) {
    if (this.#o -= 1, n) {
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
  transfer_effects(n, a) {
    for (const r of n)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    n.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(n) {
    this.#l.add(n);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(n) {
    this.#r.add(n);
  }
  settled() {
    return (this.#i ??= xu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const n = Kt = new Lr();
      !_l && !io && Fa(() => {
        n.#e || n.flush();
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
  schedule(n) {
    if (Gl = n, n.b?.is_pending && (n.f & (Cs | il | ku)) !== 0 && (n.f & ps) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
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
      var n = this.#n, a = this.#t;
      n === null ? wl = a : n.#t = a, a === null ? ws = n : a.#n = n, this.linked = !1;
    }
  }
}
function gv(t) {
  var n = io;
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
    io = n;
  }
}
function pv() {
  try {
    zf();
  } catch (t) {
    Pr(t, Gl);
  }
}
let dr = null;
function Zi(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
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
function Hu(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Un) !== 0 ? Hu(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (As | za)) !== 0 && (o & Nn) === 0 && _i(s, n, r) && (An(s, Nn), bi(
        /** @type {Effect} */
        s
      ));
    }
}
function _i(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Wo.call(n, s))
        return !0;
      if ((s.f & Un) !== 0 && _i(
        /** @type {Derived} */
        s,
        n,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(t, !1), !1;
}
function bi(t) {
  Kt.schedule(t);
}
function qu(t, n) {
  if (!((t.f & Ca) !== 0 && (t.f & Ln) !== 0)) {
    (t.f & Nn) !== 0 ? n.d.push(t) : (t.f & qa) !== 0 && n.m.push(t), An(t, Ln);
    for (var a = t.first; a !== null; )
      qu(a, n), a = a.next;
  }
}
function Wu(t) {
  An(t, Ln);
  for (var n = t.first; n !== null; )
    Wu(n), n = n.next;
}
let Go = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Uu = !1;
function hs(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Ru,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(t, n) {
  const a = hs(t);
  return nd(a), a;
}
// @__NO_SIDE_EFFECTS__
function mv(t, n = !1, a = !0) {
  const r = hs(t);
  return n || (r.equals = Pu), r;
}
function m(t, n, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ha || (Qt.f & Uo) !== 0) && zu() && (Qt.f & (Un | za | As | Uo)) !== 0 && (er === null || !er.has(t)) && Nf();
  let r = a ? Ut(n) : n;
  return Ns(t, r, jo);
}
function Ns(t, n, a = null) {
  if (!t.equals(n)) {
    us.set(t, yr ? n : t.v);
    var r = Lr.ensure();
    if (r.capture(t, n), (t.f & Un) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Nn) !== 0 && wi(s), Ba === null && mi(s);
    }
    t.wv = rd(), Yu(t, Nn, a), Gt !== null && (Gt.f & Ln) !== 0 && (Gt.f & (Ca | _r)) === 0 && (Ta === null ? Rv([t]) : Ta.push(t)), !r.is_fork && Go.size > 0 && !Uu && wv();
  }
  return n;
}
function wv() {
  Uu = !1;
  for (const t of Go) {
    (t.f & Ln) !== 0 && An(t, qa);
    let n;
    try {
      n = ko(t);
    } catch {
      n = !0;
    }
    n && Is(t);
  }
  Go.clear();
}
function yi(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return m(t, a), r;
}
function co(t) {
  m(t, t.v + 1);
}
function Yu(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Nn) === 0;
      if (c && An(l, n), (i & Uo) !== 0)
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
function Ut(t) {
  if (typeof t != "object" || t === null || Cr in t)
    return t;
  const n = gi(t);
  if (n !== yu && n !== bf)
    return t;
  var a = /* @__PURE__ */ new Map(), r = ol(t), s = /* @__PURE__ */ V(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var c = Qt, u = fs;
    La(null), ec(o);
    var d = i();
    return La(c), ec(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Cf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var w = /* @__PURE__ */ V(u.value);
          return a.set(c, w), w;
        }) : m(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Cn));
            a.set(c, d), co(s);
          }
        } else
          m(u, Cn), co(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return t;
        var d = a.get(c), w = c in i;
        if (d === void 0 && (!w || zr(i, c)?.writable) && (d = l(() => {
          var p = Ut(w ? i[c] : Cn), x = /* @__PURE__ */ V(p);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === Cn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var w = a.get(c), v = w?.v;
          if (w !== void 0 && v !== Cn)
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
        if (c === Cr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Gt !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Ut(i[c]) : Cn, p = /* @__PURE__ */ V(v);
            return p;
          }), a.set(c, u));
          var w = e(u);
          if (w === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var w = a.get(c), v = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          w.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? m(x, Cn) : p in i && (x = l(() => /* @__PURE__ */ V(Cn)), a.set(p + "", x));
          }
        if (w === void 0)
          (!v || zr(i, c)?.writable) && (w = l(() => /* @__PURE__ */ V(void 0)), m(w, Ut(u)), a.set(c, w));
        else {
          v = w.v !== Cn;
          var _ = l(() => Ut(u));
          m(w, _);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && m(k, S + 1);
          }
          co(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((w) => {
          var v = a.get(w);
          return v === void 0 || v.v !== Cn;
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
function Qi(t) {
  try {
    if (t !== null && typeof t == "object" && Cr in t)
      return t[Cr];
  } catch {
  }
  return t;
}
function _v(t, n) {
  return Object.is(Qi(t), Qi(n));
}
var mn, Ku, Gu, Xu, Vu;
function bv() {
  if (mn === void 0) {
    mn = window, Ku = document, Gu = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    Xu = zr(n, "firstChild").get, Vu = zr(n, "nextSibling").get, Gi(t) && (t[Wl] = void 0, t[Mu] = null, t[Ul] = void 0, t.__e = void 0), Gi(a) && (a[Yl] = void 0);
  }
}
function pr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function fr(t) {
  return (
    /** @type {TemplateNode | null} */
    Xu.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function bo(t) {
  return (
    /** @type {TemplateNode | null} */
    Vu.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ fr(t);
}
function Xe(t, n = !1) {
  {
    var a = /* @__PURE__ */ fr(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ bo(a) : a;
  }
}
function h(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ bo(r);
  return r;
}
function yv(t) {
  t.textContent = "";
}
function Ju() {
  return !1;
}
function xv(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function kv(t) {
  Gt === null && (Qt === null && Pf(), Rf()), yr && Af();
}
function Sv(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function xr(t, n) {
  var a = Gt;
  a !== null && (a.f & ia) !== 0 && (t |= ia);
  var r = {
    ctx: Xn,
    deps: null,
    nodes: null,
    f: t | Nn | Oa,
    first: null,
    fn: n,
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
  if ((t & Cs) !== 0)
    Ms !== null ? Ms.push(r) : Lr.ensure().schedule(r);
  else if (n !== null) {
    try {
      Is(r);
    } catch (l) {
      throw pa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Hs) === 0 && (s = s.first, (t & za) !== 0 && (t & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && Sv(s, a), Qt !== null && (Qt.f & Un) !== 0 && (t & _r) === 0)) {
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
function yo(t) {
  const n = xr(il, null);
  return An(n, Ln), n.teardown = t, n;
}
function zt(t) {
  kv();
  var n = (
    /** @type {Effect} */
    Gt.f
  ), a = !Qt && (n & Ca) !== 0 && Xn !== null && !Xn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Xn
    );
    (r.e ??= []).push(t);
  } else
    return Zu(t);
}
function Zu(t) {
  return xr(Cs | kf, t);
}
function Mv(t) {
  Lr.ensure();
  const n = xr(_r | Hs, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(n, () => {
      pa(n), r(void 0);
    }) : (pa(n), r(void 0));
  });
}
function qs(t) {
  return xr(Cs, t);
}
function Ev(t) {
  return xr(As | Hs, t);
}
function xo(t, n = 0) {
  return xr(il | n, t);
}
function I(t, n = [], a = [], r = []) {
  cv(r, n, a, (s) => {
    xr(il, () => {
      t(...s.map(e));
    });
  });
}
function Ws(t, n = 0) {
  var a = xr(za | n, t);
  return a;
}
function Ra(t) {
  return xr(Ca | Hs, t);
}
function Qu(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = yr, r = Qt;
    $i(!0), La(null);
    try {
      n.call(null);
    } finally {
      $i(a), La(r);
    }
  }
}
function ki(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && nr(() => {
      s.abort(wo);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : pa(a, n), a = r;
  }
}
function Tv(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & Ca) === 0 && pa(n), n = a;
  }
}
function pa(t, n = !0) {
  var a = !1;
  (n || (t.f & xf) !== 0) && t.nodes !== null && t.nodes.end !== null && (Av(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= ql, ki(t, n && !a), ho(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Qu(t), t.f ^= ql, t.f |= xa;
  var s = t.parent;
  s !== null && s.first !== null && $u(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Av(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ bo(t);
    t.remove(), t = a;
  }
}
function $u(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function ds(t, n, a = !0) {
  var r = [];
  ed(t, r, !0);
  var s = () => {
    a && pa(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function ed(t, n, a) {
  if ((t.f & ia) === 0) {
    t.f ^= ia;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & _r) === 0) {
        var l = (s.f & br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Ca) !== 0 && (t.f & za) !== 0;
        ed(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function Xo(t) {
  td(t, !0);
}
function td(t, n) {
  if ((t.f & ia) !== 0) {
    t.f ^= ia, (t.f & Ln) === 0 && (An(t, Nn), Lr.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & Ca) !== 0;
      td(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function Si(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ bo(a);
      n.append(a), a = s;
    }
}
let Fo = !1, yr = !1;
function $i(t) {
  yr = t;
}
let Qt = null, Ha = !1;
function La(t) {
  Qt = t;
}
let Gt = null;
function tr(t) {
  Gt = t;
}
let er = null;
function nd(t) {
  Qt !== null && (er ??= /* @__PURE__ */ new Set()).add(t);
}
let ga = null, ba = 0, Ta = null;
function Rv(t) {
  Ta = t;
}
let ad = 1, os = 0, fs = os;
function ec(t) {
  fs = t;
}
function rd() {
  return ++ad;
}
function ko(t) {
  var n = t.f;
  if ((n & Nn) !== 0)
    return !0;
  if (n & Un && (t.f &= ~vs), (n & qa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ko(
        /** @type {Derived} */
        o
      ) && Fu(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & Oa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ba === null && An(t, Ln);
  }
  return !1;
}
function sd(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(er !== null && er.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Un) !== 0 ? sd(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? An(o, Nn) : (o.f & Ln) !== 0 && An(o, qa), bi(
        /** @type {Effect} */
        o
      ));
    }
}
function od(t) {
  var n = ga, a = ba, r = Ta, s = Qt, o = er, l = Xn, i = Ha, c = fs, u = t.f;
  ga = /** @type {null | Value[]} */
  null, ba = 0, Ta = null, Qt = (u & (Ca | _r)) === 0 ? t : null, er = null, Ls(t.ctx), Ha = !1, fs = ++os, t.ac !== null && (nr(() => {
    t.ac.abort(wo);
  }), t.ac = null);
  try {
    t.f |= Yo;
    var d = (
      /** @type {Function} */
      t.fn
    ), w = d();
    t.f |= ps;
    var v = t.deps, p = Kt?.is_fork;
    if (ga !== null) {
      var x;
      if (p || ho(t, ba), v !== null && ba > 0)
        for (v.length = ba + ga.length, x = 0; x < ga.length; x++)
          v[ba + x] = ga[x];
      else
        t.deps = v = ga;
      if (xi() && (t.f & Oa) !== 0)
        for (x = ba; x < v.length; x++)
          (v[x].reactions ??= []).push(t);
    } else !p && v !== null && ba < v.length && (ho(t, ba), v.length = ba);
    if (zu() && Ta !== null && !Ha && v !== null && (t.f & (Un | qa | Nn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Ta.length; x++)
        sd(
          Ta[x],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (os++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = os;
      if (n !== null)
        for (const _ of n)
          _.rv = os;
      Ta !== null && (r === null ? r = Ta : r.push(.../** @type {Source[]} */
      Ta));
    }
    return (t.f & Or) !== 0 && (t.f ^= Or), w;
  } catch (_) {
    return Cu(_);
  } finally {
    t.f ^= Yo, ga = n, ba = a, Ta = r, Qt = s, er = o, Ls(l), Ha = i, fs = c;
  }
}
function Pv(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = mf.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & Un) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ga === null || !Wo.call(ga, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Oa) !== 0 && (o.f ^= Oa, o.f &= ~vs), o.v !== Cn && mi(o), o.ac !== null && nr(() => {
      o.ac.abort(wo), o.ac = null, An(o, Nn);
    }), vv(o), ho(o, 0);
  }
}
function ho(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      Pv(t, a[r]);
}
function Is(t) {
  var n = t.f;
  if ((n & xa) === 0) {
    An(t, Ln);
    var a = Gt, r = Fo;
    Gt = t, Fo = (n & (Ca | _r)) === 0;
    try {
      (n & (za | ku)) !== 0 ? Tv(t) : ki(t), Qu(t);
      var s = od(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = ad;
      var o;
    } finally {
      Fo = r, Gt = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), gv();
}
function e(t) {
  var n = t.f, a = (n & Un) !== 0;
  if (Qt !== null && !Ha) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(t))) {
      var s = Qt.deps;
      if ((Qt.f & Yo) !== 0)
        t.rv < os && (t.rv = os, ga === null && s !== null && s[ba] === t ? ba++ : ga === null ? ga = [t] : ga.push(t));
      else {
        Qt.deps ??= [], Wo.call(Qt.deps, t) || Qt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Qt] : Wo.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (yr && us.has(t))
    return us.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (yr) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || id(l)) && (i = wi(l)), us.set(l, i), i;
    }
    var c = (l.f & Oa) === 0 && !Ha && Qt !== null && (Fo || (Qt.f & Oa) !== 0), u = (l.f & ps) === 0;
    ko(l) && (c && (l.f |= Oa), Fu(l)), c && !u && (Bu(l), ld(l));
  }
  if (Ba?.has(t))
    return Ba.get(t);
  if ((t.f & Or) !== 0)
    throw t.v;
  return t.v;
}
function ld(t) {
  if (t.f |= Oa, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & Un) !== 0 && (n.f & Oa) === 0 && (Bu(
        /** @type {Derived} */
        n
      ), ld(
        /** @type {Derived} */
        n
      ));
}
function id(t) {
  if (t.v === Cn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (us.has(n) || (n.f & Un) !== 0 && id(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function pn(t) {
  var n = Ha;
  try {
    return Ha = !0, t();
  } finally {
    Ha = n;
  }
}
const zv = ["touchstart", "touchmove"];
function Ov(t) {
  return zv.includes(t);
}
const no = Symbol("events"), cd = /* @__PURE__ */ new Set(), Xl = /* @__PURE__ */ new Set();
function ud(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || Vl.call(n, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Fa(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function Cv(t, n, a, r = {}) {
  var s = ud(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function Ot(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = ud(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && yo(() => {
    n.removeEventListener(t, l, o);
  });
}
function X(t, n, a) {
  (n[no] ??= {})[t] = a;
}
function qt(t) {
  for (var n = 0; n < t.length; n++)
    cd.add(t[n]);
  for (var a of Xl)
    a(t);
}
let tc = null;
function Vl(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  tc = t;
  var l = 0, i = tc === t && t[no];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[no] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    wf(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, w = Gt;
    La(null), tr(null);
    try {
      for (var v, p = []; o !== null && o !== n; ) {
        try {
          var x = o[no]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && x.call(o, t);
        } catch (_) {
          v ? p.push(_) : v = _;
        }
        if (t.cancelBubble) break;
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
      t[no] = n, delete t.currentTarget, La(d), tr(w);
    }
  }
}
const Lv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Nv(t) {
  return (
    /** @type {string} */
    Lv?.createHTML(t) ?? t
  );
}
function dd(t) {
  var n = xv("template");
  return n.innerHTML = Nv(t.replaceAll("<!>", "<!---->")), n.content;
}
function Ds(t, n) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(t, n) {
  var a = (n & Au) !== 0, r = (n & Xf) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = dd(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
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
function Iv(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & Au) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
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
      ), w = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ds(d, w);
    } else
      Ds(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Vn(t, n) {
  return /* @__PURE__ */ Iv(t, n, "svg");
}
function fn(t = "") {
  {
    var n = pr(t + "");
    return Ds(n, n), n;
  }
}
function $n() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = pr();
  return t.append(n, a), Ds(n, a), t;
}
function b(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let Jl = !0;
function N(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[Yl] ??= t.nodeValue) && (t[Yl] = a, t.nodeValue = `${a}`);
}
function Dv(t, n) {
  return jv(t, n);
}
const Ao = /* @__PURE__ */ new Map();
function jv(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  bv();
  var c = void 0, u = Mv(() => {
    var d = a ?? n.appendChild(pr());
    lv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        Dt({});
        var x = (
          /** @type {ComponentContext} */
          Xn
        );
        o && (x.c = o), s && (r.$$events = s), Jl = l, c = t(p, r) || {}, Jl = !0, jt();
      },
      i
    );
    var w = /* @__PURE__ */ new Set(), v = (p) => {
      for (var x = 0; x < p.length; x++) {
        var _ = p[x];
        if (!w.has(_)) {
          w.add(_);
          var g = Ov(_);
          for (const R of [n, document]) {
            var k = Ao.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Ao.set(R, k));
            var S = k.get(_);
            S === void 0 ? (R.addEventListener(_, Vl, { passive: g }), k.set(_, 1)) : k.set(_, S + 1);
          }
        }
      }
    };
    return v(ll(cd)), Xl.add(v), () => {
      for (var p of w)
        for (const g of [n, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Ao.get(g)
          ), _ = (
            /** @type {number} */
            x.get(p)
          );
          --_ == 0 ? (g.removeEventListener(p, Vl), x.delete(p), x.size === 0 && Ao.delete(g)) : x.set(p, _);
        }
      Xl.delete(v), d !== a && d.parentNode?.removeChild(d);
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
  constructor(n, a = !0) {
    this.anchor = n, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (n) => {
    if (this.#e.has(n)) {
      var a = (
        /** @type {Key} */
        this.#e.get(n)
      ), r = this.#n.get(a);
      if (r)
        Xo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Xo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (pa(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Si(l, u), u.append(pr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            pa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ds(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (n) => {
    this.#e.delete(n);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (pa(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      Kt
    ), s = Ju();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = pr();
        o.append(l), this.#t.set(n, {
          effect: Ra(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          Ra(() => a(this.anchor))
        );
    if (this.#e.set(r, n), s) {
      for (const [i, c] of this.#n)
        i === n ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === n ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function K(t, n, a = !1) {
  var r = new ul(t), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ws(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Bv = Symbol("NaN");
function go(t, n, a) {
  var r = new ul(t);
  Ws(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Bv), r.ensure(s, a);
  });
}
function ja(t, n) {
  return n;
}
function Hv(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let w = n[i];
    ds(
      w,
      () => {
        if (o) {
          if (o.pending.delete(w), o.done.add(w), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Zl(t, ll(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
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
      yv(d), d.append(u), t.items.clear();
    }
    Zl(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Zl(t, n, a = !0) {
  var r;
  if (t.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (r?.has(o)) {
      o.f |= Qa;
      const l = document.createDocumentFragment();
      Si(o, l);
    } else
      pa(n[s], a);
  }
}
var nc;
function St(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & Tu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(pr());
  }
  var d = null, w = /* @__PURE__ */ _o(() => {
    var R = a();
    return (
      /** @type {V[]} */
      ol(R) ? R : R == null ? [] : ll(R)
    );
  }), v, p = /* @__PURE__ */ new Map(), x = !0;
  function _(R) {
    (S.effect.f & xa) === 0 && (S.pending.delete(R), S.fallback = d, qv(S, v, l, n, r), d !== null && (v.length === 0 ? (d.f & Qa) === 0 ? Xo(d) : (d.f ^= Qa, ao(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var k = Ws(() => {
    v = /** @type {V[]} */
    e(w);
    for (var R = v.length, O = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Kt
    ), T = Ju(), z = 0; z < R; z += 1) {
      var C = v[z], L = r(C, z), E = x ? null : i.get(L);
      E ? (E.v && Ns(E.v, C), E.i && Ns(E.i, z), T && D.unskip_effect(E.e)) : (E = Wv(
        i,
        x ? l : nc ??= pr(),
        C,
        L,
        z,
        s,
        n,
        a
      ), x || (E.e.f |= Qa), i.set(L, E)), O.add(L);
    }
    if (R === 0 && o && !d && (x ? d = Ra(() => o(l)) : (d = Ra(() => o(nc ??= pr())), d.f |= Qa)), R > O.size && Tf(), !x)
      if (p.set(D, O), T) {
        for (const [B, W] of i)
          O.has(B) || D.skip_effect(W.e);
        D.oncommit(_), D.ondiscard(g);
      } else
        _(D);
    e(w);
  }), S = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function Qs(t) {
  for (; t !== null && (t.f & Ca) === 0; )
    t = t.next;
  return t;
}
function qv(t, n, a, r, s) {
  var o = (r & Ff) !== 0, l = n.length, i = t.items, c = Qs(t.effect.first), u, d = null, w, v = [], p = [], x, _, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = n[k], _ = s(x, k), g = /** @type {EachItem} */
      i.get(_).e, (g.f & Qa) === 0 && (g.nodes?.a?.measure(), (w ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (x = n[k], _ = s(x, k), g = /** @type {EachItem} */
    i.get(_).e, t.outrogroups !== null)
      for (const E of t.outrogroups)
        E.pending.delete(g), E.done.delete(g);
    if ((g.f & ia) !== 0 && (Xo(g), o && (g.nodes?.a?.unfix(), (w ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Qa) !== 0)
      if (g.f ^= Qa, g === c)
        ao(g, null, a);
      else {
        var S = d ? d.next : c;
        g === t.effect.last && (t.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Tr(t, d, g), Tr(t, g, S), ao(g, S, a), d = g, v = [], p = [], c = Qs(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (v.length < p.length) {
          var R = p[0], O;
          d = R.prev;
          var D = v[0], T = v[v.length - 1];
          for (O = 0; O < v.length; O += 1)
            ao(v[O], R, a);
          for (O = 0; O < p.length; O += 1)
            u.delete(p[O]);
          Tr(t, D.prev, T.next), Tr(t, d, D), Tr(t, T, R), c = R, d = T, k -= 1, v = [], p = [];
        } else
          u.delete(g), ao(g, c, a), Tr(t, g.prev, g.next), Tr(t, g, d === null ? t.effect.first : d.next), Tr(t, d, g), d = g;
        continue;
      }
      for (v = [], p = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Qs(c.next);
      if (c === null)
        continue;
    }
    (g.f & Qa) === 0 && v.push(g), d = g, c = Qs(g.next);
  }
  if (t.outrogroups !== null) {
    for (const E of t.outrogroups)
      E.pending.size === 0 && (Zl(t, ll(E.done)), t.outrogroups?.delete(E));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (g of u)
        (g.f & ia) === 0 && z.push(g);
    for (; c !== null; )
      (c.f & ia) === 0 && c !== t.fallback && z.push(c), c = Qs(c.next);
    var C = z.length;
    if (C > 0) {
      var L = (r & Tu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < C; k += 1)
          z[k].nodes?.a?.measure();
        for (k = 0; k < C; k += 1)
          z[k].nodes?.a?.fix();
      }
      Hv(t, z, L);
    }
  }
  o && Fa(() => {
    if (w !== void 0)
      for (g of w)
        g.nodes?.a?.apply();
  });
}
function Wv(t, n, a, r, s, o, l, i) {
  var c = (l & Df) !== 0 ? (l & Bf) === 0 ? /* @__PURE__ */ mv(a, !1, !1) : hs(a) : null, u = (l & jf) !== 0 ? hs(s) : null;
  return {
    v: c,
    i: u,
    e: Ra(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function ao(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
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
function Tr(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function So(t, n, ...a) {
  var r = new ul(t);
  Ws(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Uv(t, n, a) {
  var r = new ul(t);
  Ws(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Yv = () => performance.now(), vr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => Yv(),
  tasks: /* @__PURE__ */ new Set()
};
function fd() {
  const t = vr.now();
  vr.tasks.forEach((n) => {
    n.c(t) || (vr.tasks.delete(n), n.f());
  }), vr.tasks.size !== 0 && vr.tick(fd);
}
function Kv(t) {
  let n;
  return vr.tasks.size === 0 && vr.tick(fd), {
    promise: new Promise((a) => {
      vr.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      vr.tasks.delete(n);
    }
  };
}
function Ro(t, n) {
  nr(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function Gv(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function ac(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Gv(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const Xv = (t) => t;
function Vv(t, n, a) {
  var r = (
    /** @type {Effect} */
    Gt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = n()(this.element, { from: o, to: l }, a?.());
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
      if (!t.getAnimations().length) {
        var { position: u, width: d, height: w } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = w;
          var p = t.getBoundingClientRect();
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
          t.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function ka(t, n, a, r) {
  var s = (t & Yf) !== 0, o = (t & Kf) !== 0, l = s && o, i = (t & Gf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, w = n.style.overflow, v, p;
  function x() {
    return nr(() => u ??= a()(n, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || v?.abort(), v = Vo(
        n,
        x(),
        p,
        1,
        () => {
          Ro(n, "introstart");
        },
        () => {
          Ro(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = w;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      n.inert = !0, p = Vo(
        n,
        x(),
        v,
        0,
        () => {
          Ro(n, "outrostart");
        },
        () => {
          Ro(n, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      v?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((g.nodes.t ??= []).push(_), s && Jl) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & br) !== 0; )
        for (; (S = S.parent) && (S.f & za) === 0; )
          ;
      k = !S || (S.f & ps) !== 0;
    }
    k && qs(() => {
      pn(() => _.in());
    });
  }
}
function Vo(t, n, a, r, s, o) {
  var l = r === 1;
  if (Ss(n)) {
    var i, c = !1;
    return Fa(() => {
      if (!c) {
        var k = n({ direction: l ? "in" : "out" });
        i = Vo(t, k, a, r, s, o);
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
  if (a?.deactivate(), !n?.duration && !n?.delay)
    return s(), o(), {
      abort: $t,
      deactivate: $t,
      reset: $t,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: w, easing: v = Xv } = n;
  var p = [];
  if (l && a === void 0 && (w && w(0, 1), d)) {
    var x = ac(d(0, 1));
    p.push(x, x);
  }
  var _ = () => 1 - r, g = t.animate(p, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, R = (
      /** @type {number} */
      n.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var T = Math.ceil(R / 16.666666666666668), z = 0; z <= T; z += 1) {
          var C = k + S * v(z / T), L = ac(d(C, 1 - C));
          O.push(L), D ||= L.overflow === "hidden";
        }
      D && (t.style.overflow = "hidden"), _ = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return k + S * v(E / R);
      }, w && Kv(() => {
        if (g.playState !== "running") return !1;
        var E = _();
        return w(E, 1 - E), !0;
      });
    }
    g = t.animate(O, { duration: R, fill: "forwards" }), g.onfinish = () => {
      _ = () => r, w?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && w?.(1, 0);
    },
    t: () => _()
  };
}
function Rn(t, n, a) {
  qs(() => {
    var r = pn(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function vd(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = vd(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function Jv() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = vd(t)) && (r && (r += " "), r += n);
  return r;
}
function dl(t) {
  return typeof t == "object" ? Jv(t) : t ?? "";
}
const rc = [...` 	
\r\f \v\uFEFF`];
function Zv(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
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
function sc(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Qv(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += sc(r)), s && (a += sc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Ye(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[Wl]
  );
  if (l !== a || l === void 0) {
    var i = Zv(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[Wl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function bl(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Vt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[Ul]
  );
  if (s !== n) {
    var o = Qv(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[Ul] = n;
  } else r && (Array.isArray(r) ? (bl(t, a?.[0], r[0]), bl(t, a?.[1], r[1], "important")) : bl(t, a, r));
  return r;
}
function ro(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!ol(n))
      return Zf();
    for (var r of t.options)
      r.selected = n.includes(oc(r));
    return;
  }
  for (r of t.options) {
    var s = oc(r);
    if (_v(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function Po(t) {
  var n = new MutationObserver(() => {
    "__value" in t && ro(t, t.__value);
  });
  n.observe(t, {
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
    n.disconnect();
  });
}
function oc(t) {
  return "__value" in t ? t.__value : t.value;
}
const $v = Symbol("is custom element"), eh = Symbol("is html"), th = Mf ? "progress" : "PROGRESS";
function hr(t, n) {
  var a = Mi(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== th) || (t.value = n ?? "");
}
function nh(t, n) {
  var a = Mi(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function ge(t, n, a, r) {
  var s = Mi(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Sf] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && ah(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function Mi(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Mu] ??= {
      [$v]: t.nodeName.includes("-"),
      [eh]: t.namespaceURI === Vf
    }
  );
}
var lc = /* @__PURE__ */ new Map();
function ah(t) {
  var n = t.getAttribute("is") || t.nodeName, a = lc.get(n);
  if (a) return a;
  lc.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = _f(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = gi(s);
  }
  return a;
}
function gs(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Iu(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = yl(t) ? xl(o) : o, a(o), Kt !== null && r.add(Kt), await Nr(), o !== (o = n())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var u = t.value.length;
        l === i && i === c && u > c ? (t.selectionStart = u, t.selectionEnd = u) : (t.selectionStart = l, t.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  pn(n) == null && t.value && (a(yl(t) ? xl(t.value) : t.value), Kt !== null && r.add(Kt)), xo(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    yl(t) && s === xl(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function rh(t, n, a = n) {
  Iu(t, "change", (r) => {
    var s = r ? t.defaultChecked : t.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  pn(n) == null && a(t.checked), xo(() => {
    var r = n();
    t.checked = !!r;
  });
}
function yl(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function xl(t) {
  return t === "" ? null : +t;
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
  constructor(n) {
    this.#t = n;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(n, a) {
    var r = this.#e.get(n) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(n, r), this.#l().observe(n, this.#t), () => {
      var s = this.#e.get(n);
      s.delete(a), s.size === 0 && (this.#e.delete(n), this.#n.unobserve(n));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (n) => {
        for (var a of n) {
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
function Ir(t, n, a) {
  var r = sh.observe(t, () => a(t[n]));
  qs(() => (pn(() => a(t[n])), r));
}
function kl(t, n) {
  return t === n || t?.[Cr] === n;
}
function Yn(t = {}, n, a, r) {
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
        kl(a(...i), t) || (n(t, ...i), l && kl(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & ql; )
        c = c.parent;
      const u = () => {
        i && kl(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function oh(t, n, a = n) {
  var r = t === "x", s = () => nr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  xo(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), qs(s), yo(() => {
    removeEventListener("scroll", s);
  });
}
function hd(t, n) {
  sv(window, ["resize"], () => nr(() => n(window[t])));
}
const lh = {
  get(t, n) {
    let a = t.props.length;
    for (; a--; ) {
      let r = t.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && n in r) return r[n];
    }
  },
  set(t, n, a) {
    let r = t.props.length;
    for (; r--; ) {
      let s = t.props[r];
      Ss(s) && (s = s());
      const o = zr(s, n);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(t, n) {
    let a = t.props.length;
    for (; a--; ) {
      let r = t.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && n in r) {
        const s = zr(r, n);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(t, n) {
    if (n === Cr || n === Su) return !1;
    for (let a of t.props)
      if (Ss(a) && (a = a()), a != null && n in a) return !0;
    return !1;
  },
  ownKeys(t) {
    const n = [];
    for (let a of t.props)
      if (Ss(a) && (a = a()), !!a) {
        for (const r in a)
          n.includes(r) || n.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          n.includes(r) || n.push(r);
      }
    return n;
  }
};
function ih(...t) {
  return new Proxy({ props: t }, lh);
}
function re(t, n, a, r) {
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
  let w;
  if (o) {
    var v = Cr in t || Su in t;
    w = zr(t, n)?.set ?? (v && n in t ? (O) => t[n] = O : void 0);
  }
  var p, x = !1;
  o ? [p, x] = av(() => (
    /** @type {V} */
    t[n]
  )) : p = /** @type {V} */
  t[n], p === void 0 && r !== void 0 && (p = d(), w && (Of(), w(p)));
  var _;
  if (_ = () => {
    var O = (
      /** @type {V} */
      t[n]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & qf) === 0)
    return _;
  if (w) {
    var g = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, D) {
        return arguments.length > 0 ? ((!D || g || x) && w(D ? _() : O), O) : _();
      })
    );
  }
  var k = !1, S = ((a & Hf) !== 0 ? vo : _o)(() => (k = !1, _()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(O, D) {
      if (arguments.length > 0) {
        const T = D ? e(S) : o ? Ut(O) : O;
        return m(S, T), k = !0, i !== void 0 && (i = T), O;
      }
      return yr && k || (R.f & xa) !== 0 ? S.v : e(S);
    })
  );
}
function wn(t) {
  Xn === null && Eu(), zt(() => {
    const n = pn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function ch(t) {
  Xn === null && Eu(), wn(() => () => pn(t));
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
function Sl(t) {
  Pa = gh(t), Ti();
  for (const n of $l) n(Pa);
  return Pa;
}
function vh(t) {
  return $l.add(t), () => $l.delete(t);
}
function so(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function hh(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: qn(so(t.r, n.r), 0, 255),
    g: qn(so(t.g, n.g), 0, 255),
    b: qn(so(t.b, n.b), 0, 255),
    a: qn(so(t.a, n.a), 0, 1)
  };
}
function gh(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(gr))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = hh(n[r], s) : a[r] = so(n[r], s);
  return a;
}
function Ea({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function ic(t, n) {
  const a = 0.4 + qn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(n, 0, 100) / 100) };
}
function cc(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ph = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function mh(t, n, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const w = [], v = (p, x, _, g) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(g, _);
    S < 0 && (S += Math.PI * 2);
    const R = Tn(cc(S, a), 3);
    w.push(`rgba(255, 255, 255, ${R}) ${Tn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [p, x, _] of ph)
    for (let g = 0; g <= u; g++) {
      const [k, S] = d[_ ? u - g : g];
      v(p * (i + k), x * (c + S), p * k ** (r - 1), -x * S ** (r - 1));
    }
  return w.push(`rgba(255, 255, 255, ${Tn(cc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${w.join(", ")})`;
}
function Ti() {
  const t = Pa, n = document.documentElement.style, a = ic(t.refFresnelRange, t.refFresnelHardness), r = ic(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${Tn(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${Tn(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Ea(t.tint)), n.setProperty("--glass-tint-light", Ea(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Ea(t.sheet)), n.setProperty("--glass-tint-sheet-light", Ea(t.sheetLight)), n.setProperty("--glass-ctl-dark", Ea(t.control)), n.setProperty("--glass-ctl-light", Ea(t.controlLight)), n.setProperty("--glass-text-dark", Ea(t.ink)), n.setProperty("--glass-text-light", Ea(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Ea(t.tally)), n.setProperty("--glass-tint-tally-light", Ea(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Ea(t.tallyInk)), n.setProperty("--glass-text-tally-light", Ea(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${Tn(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${Tn(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${Tn(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${Tn(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${Tn(t.shadowX)}px ${Tn(-t.shadowY)}px ${Tn(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(Tn(qn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${Tn(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(Tn(Math.log2(qn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(qn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${Tn(r.width)}px`), n.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function qn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function wh(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const _h = 0.75;
function bh(t, n, a) {
  const r = t / 2, s = n / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, p) => wh(v - r, p - s, r, s, l, o), d = 256, w = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const p = 1 - v / d, x = Math.asin(qn(p * p, 0, 1)), _ = Math.asin(qn(Math.sin(x) / c, 0, 1));
    w[v] = Math.tan(x - _) * i;
  }
  return (v, p) => {
    const x = Math.max(-u(v, p), _h);
    if (x >= i) return null;
    const _ = w[Math.round(x / i * d)];
    if (_ === 0) return null;
    const g = 0.75, k = u(v + g, p) - u(v - g, p), S = u(v, p + g) - u(v, p - g), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -_ / R;
    return { dx: k * O, dy: S * O };
  };
}
function yh(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, w = new Float32Array(d), v = new Float32Array(d);
  let p = 0;
  for (let _ = 0; _ < o; _++)
    for (let g = 0; g < s; g++) {
      const k = r((g + 0.5) / a, (_ + 0.5) / a);
      if (!k) continue;
      const S = _ * s + g;
      w[S] = k.dx, v[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > p && (p = R);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let _ = 0; _ < d; _++) {
    const g = _ * 4;
    u[g] = 128 + qn(Math.round(w[_] * x), -127, 127), u[g + 1] = 128 + qn(Math.round(v[_] * x), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const Ml = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function El(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const xh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _s = null, kh = 0;
function Sh() {
  if (_s) return _s;
  const t = document.createElementNS(Ql, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), _s = document.createElementNS(Ql, "defs"), t.appendChild(_s), document.body.appendChild(t), _s.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${xh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _s;
}
function Pn(t) {
  const n = `glass-refract-${++kh}`, a = document.createElementNS(Ql, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Sh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const w = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", Pa.blurEdge ? "" : d), t.style.setProperty("--glass-post", Pa.blurEdge ? d : "");
  }
  function p() {
    const D = getComputedStyle(t), T = D.borderTopLeftRadius, z = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Pa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Pa.shapeRadius,
      shapeRoundness: z ? 2 ** z : Pa.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", mh(r, s, p()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const D = p(), T = yh(r, s, o, bh(r, s, D)), z = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + El(T.scale * (1 + z), Ml[0], "r") + El(T.scale, Ml[1], "g") + El(T.scale * (1 - z), Ml[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, v();
    const C = getComputedStyle(t).backdropFilter.includes("url(");
    C || (d = "", v()), t.classList.toggle("bends", C), u = c.map((L) => Pa[L]).join(" ");
  }
  function g() {
    w || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const k = new ResizeObserver(([D]) => {
    const T = D.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, x(), g());
  });
  k.observe(t);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), g();
  }
  R();
  const O = vh(() => {
    x(), c.map((D) => Pa[D]).join(" ") !== u ? g() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), S.removeEventListener("change", R), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
const gd = "photos.theme", pd = "dark", Mh = { dark: "#000000", light: "#ffffff" };
function md(t) {
  return document.documentElement.dataset.theme = t, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Mh[t]), t;
}
function Ai() {
  return document.documentElement.dataset.theme === "light" ? "light" : pd;
}
function Eh() {
  const t = localStorage.getItem(gd);
  return md(t === "dark" || t === "light" ? t : pd);
}
function Ri(t) {
  return localStorage.setItem(gd, t), md(t);
}
var Th = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ah = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Rh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ei(t, n) {
  Dt(n, !0);
  let a = /* @__PURE__ */ V(Ut(Ai()));
  const r = /* @__PURE__ */ F(() => e(a) === "dark" ? "White background" : "Black background");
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
  }), X("click", s, () => m(a, Ri(e(a) === "dark" ? "light" : "dark"), !0)), b(t, s), jt();
}
qt(["click"]);
var Ph = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), zh = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Mo(t, n) {
  Dt(n, !0);
  let a = re(n, "title", 3, "Add photos"), r = re(n, "children", 3, void 0), s = re(n, "wide", 3, !1), o = re(n, "height", 15, 0);
  var l = zh();
  let i;
  var c = f(l), u = f(c), d = f(u), w = h(u, 2), v = f(w);
  {
    var p = (k) => {
      var S = $n(), R = Xe(S);
      So(R, r), b(k, S);
    }, x = (k) => {
      var S = Ph(), R = f(S);
      I(() => N(R, a())), b(k, S);
    };
    K(v, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var _ = h(w, 2), g = f(_);
  ei(g, {}), Rn(c, (k) => Pn?.(k)), qs(() => Ir(c, "clientHeight", o)), I(() => i = Ye(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), b(t, l), jt();
}
qt(["click"]);
const Oh = (t) => `lists-${t}`, Ch = "X-Keep", Lh = "X-Stay", fl = 1 / 0, Eo = (t) => t === fl ? "full" : String(t), wd = (t) => t === "full" ? fl : Number(t), Nh = (t) => t <= 384 ? 64 : t <= 768 ? 32 : t <= 1536 ? 12 : 4;
function Ih(t, n) {
  const a = [];
  for (let r = 0; r < t.length; r += n) a.push(t.slice(r, r + n));
  return a;
}
function Dh(t, n) {
  const a = new Set(t), r = n.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: t.filter((o) => !s.has(o)) };
}
function jh({ photos: t, bytes: n, full: a }) {
  const r = Object.keys(n).map((o) => ({ edge: Number(o), bytes: n[o], photos: t })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: fl, bytes: a.bytes, photos: t.filter((o) => !s.has(o)) }];
}
function Fh(t) {
  let n = 0;
  return t.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: n += r })).slice(1);
}
const Rs = [768, 1536], _d = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Pi = /* @__PURE__ */ new Set();
function Bh(t = []) {
  for (const n of t) Pi.add(n);
}
const zi = (t, n) => `/${t}/${n}.webp${Pi.has(n) ? "?hidden" : ""}`, Es = (t, n = gn) => n ? `/p/384/${t}` : zi("t", t), uc = (t, n = gn) => n ? `/p/160/${t}` : zi("t", t), ns = (t) => Rs.find((n) => t * _d <= n) ?? Rs[Rs.length - 1], Jo = (t, n = 1 / 0, a = gn) => a ? `/p/${ns(n)}/${t}` : zi(ns(n) === Rs[0] ? "m" : "d", t), bd = Rs[Rs.length - 1], Hh = (t) => t * _d > bd, qh = (t, n = gn) => n ? `/p/full/${t}` : `/x/${t}.avif${Pi.has(t) ? "?hidden" : ""}`;
function Wh(t) {
  const n = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(r, String(o));
      else
        n.set(r, String(s));
  const a = n.toString();
  return a ? "?" + a : "";
}
const ti = (t, n = {}) => t + Wh(n);
async function oa(t, n = {}) {
  const a = await fetch(ti(t, n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Bh(r.hidden), r;
}
async function ha(t, n) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function dc(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Yt = {
  // --- reads
  photos: (t) => oa("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => oa("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => oa("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => oa("/api/triage/counts", { ...dc(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => oa("/api/triage/files"),
  screen: (t, n = {}) => oa("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => oa("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => oa("/api/triage/page", { ...dc(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => oa("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => ha("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => ha("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => ha("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => ha("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => oa("/api/people"),
  faces: (t) => oa("/api/people/faces", t),
  name: (t) => ha("/api/people", t),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (t) => ha("/api/people/in", { photos: t }),
  notIn: (t, n) => ha("/api/people/photos", { action: "not", person: t, photos: n }),
  undoNotIn: (t) => ha("/api/people/photos", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => oa("/api/out", t),
  hide: (t, n) => ha("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => ha("/api/stack", t),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (t, n) => ha("/api/take-out", { photos: t, out: n }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => oa("/api/accounts"),
  accountPhotos: (t) => oa("/api/accounts/count", { person: t }),
  account: (t) => ha("/api/accounts", t),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (t) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: t ? { [Lh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw n.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => ha("/api/reveal", { id: t }),
  revealOrigin: (t) => ha("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), n = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return n;
  },
  rebuildStatus: () => oa("/api/triage/rebuild")
};
function Uh() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function yd(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const fc = ["B", "KB", "MB", "GB", "TB"];
function ea(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < fc.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${fc[a]}`;
}
function ft(t) {
  return (Number(t) || 0).toLocaleString();
}
const Yh = "bdfghjkmnprstvwz", Kh = "aeiou", vc = 5;
function hc(t = (n) => crypto.getRandomValues(new Uint32Array(n))) {
  const n = (r) => Yh[r % 16] + Kh[Math.floor(r / 16) % 5], a = Array.from(t(vc * 2), n);
  return Array.from({ length: vc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Gh(t, n) {
  const a = n.filter((r) => t.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Xh = (t, n) => `${t}
Password: ${n}`;
function gc({ message: t }, n) {
  return / 409 \(password\)/.test(t) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(t) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(t) ? `A password has at least ${n} characters, and not the same few over and over.` : / 400 \(name\)/.test(t) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(t) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(t) ? "That account is no longer there. Load the page again." : / 503 /.test(t) ? "The site is busy. Try again in a moment." : `That did not work: ${t}`;
}
const pc = 40;
function Vh(t) {
  return {
    likely: t.filter((n) => n.friend && !n.animal),
    pets: t.filter((n) => n.friend && n.animal),
    others: t.filter((n) => !n.friend)
  };
}
const $a = (t) => t.trim().split(/\s+/).join(" ");
function Jh(t, n, a, r) {
  return r.size ? { action: "name", name: $a(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: $a(t), grp: n.grp };
}
const Zh = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Qh(t) {
  return Zh.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function mc(t, n) {
  return new Set(n.map((a) => a.id).filter((a) => t.has(a)));
}
function ni(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var $h = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), eg = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), tg = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), ng = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function wc(t, n) {
  Dt(n, !0);
  let a = re(n, "account", 3, null), r = re(n, "busy", 3, !1), s = re(n, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ V(Ut(o?.name ?? "")), i = /* @__PURE__ */ V(Ut(o?.people.filter((Q) => n.people.some((_e) => _e.id === Q)) ?? [])), c = /* @__PURE__ */ V(Ut(o?.unsure ?? !1)), u = /* @__PURE__ */ V(Ut(o ? "" : hc())), d = /* @__PURE__ */ V(
    null
    // how many photographs that is: `{sure, all}`
  );
  const w = /* @__PURE__ */ F(() => e(i).join(",")), v = /* @__PURE__ */ F(() => e(u) !== "" && e(u).length < n.shortest), p = /* @__PURE__ */ F(() => $a(e(l)) && e(i).length && !e(v) && (o || e(u))), x = (Q) => `${ft(Q)} ${Q === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Q = e(w);
    if (m(d, null), !Q) return;
    let _e = !0;
    return Yt.accountPhotos(Q).then(
      (ie) => _e && m(d, ie),
      () => {
      }
      // the number is only not shown
    ), () => _e = !1;
  });
  const _ = (Q) => m(
    i,
    e(i).includes(Q) ? e(i).filter((_e) => _e !== Q) : [...e(i), Q],
    !0
  );
  function g(Q) {
    Q.preventDefault(), !(!e(p) || r()) && n.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var k = ng(), S = f(k), R = h(f(S), 2);
  cl(R, !o);
  var O = h(S, 2), D = h(f(O), 2);
  St(D, 21, () => n.people, (Q) => Q.id, (Q, _e) => {
    const ie = /* @__PURE__ */ F(() => e(i).includes(e(_e).id));
    var me = $h();
    let Ve;
    var $e = f(me), Ke = h($e), Ce = f(Ke);
    I(
      (Qe) => {
        ge(me, "aria-pressed", e(ie)), Ve = Ye(me, 1, "svelte-1wjmhws", null, Ve, { on: e(ie) }), N($e, e(_e).name), N(Ce, Qe);
      },
      [
        () => ft(e(c) ? e(_e).all : e(_e).sure)
      ]
    ), X("click", me, () => _(e(_e).id)), b(Q, me);
  });
  var T = h(D, 2), z = f(T), C = h(z, 2), L = f(C), E = h(T, 2), B = f(E);
  {
    var W = (Q) => {
      var _e = fn("Choose one or more people. A photo is shown if any of them is in it.");
      b(Q, _e);
    }, G = (Q) => {
      var _e = eg(), ie = Xe(_e), me = h(ie);
      I(
        (Ve) => {
          N(ie, `They will see ${Ve ?? ""}. `), ge(me, "href", `/?person=${e(w) ?? ""}`);
        },
        [
          () => x(e(c) ? e(d).all : e(d).sure)
        ]
      ), b(Q, _e);
    }, U = (Q) => {
      var _e = fn(" ");
      b(Q, _e);
    };
    K(B, (Q) => {
      e(i).length ? e(d) ? Q(G, 1) : Q(U, -1) : Q(W);
    });
  }
  var oe = h(O, 2), ce = f(oe), $ = f(ce), ee = h(ce, 2), ue = f(ee), q = h(ue, 2), Y = h(oe, 2);
  let ne;
  var Z = f(Y), fe = h(Y, 2);
  {
    var Se = (Q) => {
      var _e = tg(), ie = f(_e);
      I(() => N(ie, s())), b(Q, _e);
    };
    K(fe, (Q) => {
      s() && Q(Se);
    });
  }
  var ve = h(fe, 2), he = f(ve), ye = f(he), We = h(he, 2);
  I(
    (Q) => {
      N(L, `Include matches that are less sure${Q ?? ""} `), N($, o ? "New password" : "Password"), ge(ue, "placeholder", o ? "Unchanged" : ""), ne = Ye(Y, 1, "svelte-1wjmhws", null, ne, { failed: e(v) }), N(Z, `At least ${n.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), he.disabled = !e(p) || r(), N(ye, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", k, g), gs(R, () => e(l), (Q) => m(l, Q)), rh(z, () => e(c), (Q) => m(c, Q)), gs(ue, () => e(u), (Q) => m(u, Q)), X("click", q, () => m(u, hc(), !0)), X("click", We, function(...Q) {
    n.oncancel?.apply(this, Q);
  }), b(t, k), jt();
}
qt(["click"]);
var ag = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), rg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), sg = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), og = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), lg = /* @__PURE__ */ M("<button>New account</button>"), ig = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), cg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), ug = /* @__PURE__ */ M('<li class="none svelte-9lrgvc">Only you, so far.</li>'), dg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), fg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function vg(t, n) {
  Dt(n, !0);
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
      m(a, await Yt.accounts());
    } catch (E) {
      m(r, gc(E, 0), !0);
    }
  });
  async function d(E) {
    if (e(s)) return !1;
    m(s, !0), m(r, "");
    try {
      return m(a, await Yt.account(E)), !0;
    } catch (B) {
      return m(r, gc(B, e(a).shortest), !0), !1;
    } finally {
      m(s, !1);
    }
  }
  async function w(E) {
    await d({ action: "save", ...E }) && (m(o, null), m(i, !1), m(l, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function v(E) {
    m(r, ""), m(l, null), m(o, E, !0);
  }
  async function p(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (m(l, null), await d({ action: "remove", id: E.id }));
  }
  async function x() {
    try {
      await navigator.clipboard.writeText(Xh(u, e(l).password)), m(i, !0);
    } catch {
      m(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var _ = fg(), g = Xe(_);
  Mo(g, { title: "Accounts" });
  var k = h(g, 2), S = f(k);
  {
    var R = (E) => {
      var B = ag(), W = f(B);
      I(() => N(W, e(r))), b(E, B);
    };
    K(S, (E) => {
      e(r) && !e(o) && E(R);
    });
  }
  var O = h(S, 2);
  {
    var D = (E) => {
      var B = rg(), W = f(B), G = f(W), U = h(W, 4), oe = h(f(U), 2), ce = f(oe), $ = h(oe, 4), ee = f($), ue = h(U, 2), q = f(ue), Y = f(q), ne = h(q, 2);
      I(() => {
        N(G, `${e(l).name ?? ""} can sign in now`), N(ce, u), N(ee, e(l).password), N(Y, e(i) ? "Copied" : "Copy both");
      }), X("click", q, x), X("click", ne, () => m(l, null)), b(E, B);
    };
    K(O, (E) => {
      e(l) && E(D);
    });
  }
  var T = h(O, 2);
  {
    var z = (E) => {
      var B = $n(), W = Xe(B);
      {
        var G = (U) => {
          var oe = sg();
          b(U, oe);
        };
        K(W, (U) => {
          e(r) || U(G);
        });
      }
      b(E, B);
    }, C = (E) => {
      var B = og();
      b(E, B);
    }, L = (E) => {
      var B = dg(), W = Xe(B), G = h(f(W), 2);
      {
        var U = (ee) => {
          var ue = lg();
          X("click", ue, () => v("new")), b(ee, ue);
        };
        K(G, (ee) => {
          e(o) !== "new" && ee(U);
        });
      }
      var oe = h(W, 4);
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
            onsave: w,
            oncancel: () => m(o, null)
          });
        };
        K(oe, (ee) => {
          e(o) === "new" && ee(ce);
        });
      }
      var $ = h(oe, 2);
      St(
        $,
        21,
        () => e(a).accounts,
        (ee) => ee.id,
        (ee, ue) => {
          var q = cg(), Y = f(q);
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
                onsave: w,
                oncancel: () => m(o, null)
              });
            }, Z = (fe) => {
              var Se = ig(), ve = f(Se), he = f(ve), ye = f(he), We = h(he, 2), Q = f(We), _e = h(ve, 2), ie = h(_e, 2);
              I(
                (me, Ve) => {
                  N(ye, e(ue).name), N(Q, `${me ?? ""} · ${Ve ?? ""}`), _e.disabled = e(s), ie.disabled = e(s);
                },
                [
                  () => Gh(e(ue).people, e(a).people) || "Nobody who is still named",
                  () => c(e(ue).photos)
                ]
              ), X("click", _e, () => v(e(ue).id)), X("click", ie, () => p(e(ue))), b(fe, Se);
            };
            K(Y, (fe) => {
              e(o) === e(ue).id ? fe(ne) : fe(Z, -1);
            });
          }
          b(ee, q);
        },
        (ee) => {
          var ue = $n(), q = Xe(ue);
          {
            var Y = (ne) => {
              var Z = ug();
              b(ne, Z);
            };
            K(q, (ne) => {
              e(o) !== "new" && ne(Y);
            });
          }
          b(ee, ue);
        }
      ), b(E, B);
    };
    K(T, (E) => {
      e(a) === null ? E(z) : e(a).people.length ? E(L, -1) : E(C, 1);
    });
  }
  b(t, _), jt();
}
qt(["click"]);
const [hg, gg] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function mr(t, n = "long") {
  return (n === "long" ? hg : gg).format(vl(t));
}
const pg = new Intl.DateTimeFormat(void 0, { month: "long" }), Oi = new Intl.DateTimeFormat(void 0, { month: "short" }), mg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), xd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function vl(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function wg(t) {
  return t ? { name: Oi.format(vl(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function _g(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = vl(t);
  return {
    month: Oi.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: xd.format(a)
  };
}
function bg(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = vl(t), s = t.slice(0, 4), o = mg.format(r), l = xd.format(r);
  return n && a >= 164 ? [[(a >= 202 ? pg : Oi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const Ci = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], kd = "photos.days";
function yg() {
  const t = localStorage.getItem(kd);
  return Ci.some(({ value: n }) => n === t) ? t : "above";
}
function xg(t) {
  return localStorage.setItem(kd, t), t;
}
async function cr(t, n) {
  let a;
  try {
    a = await fetch(`/api/import${t}`, n === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n)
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
  scan: (t) => cr("/scan", t === void 0 ? {} : { source: t }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += _c)
      await cr("/choose", { [t]: n.slice(a, a + _c) });
  }
}, ai = (t) => `/api/import/t/${t.s}.webp`, kg = (t) => `/api/import/p/${t.s}.webp`, Sg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Zo = (t) => Sg[t.hint], Sd = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", ri = (t) => t ? mr(t) : "No reliable date";
function Mg(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function hl(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const si = (t, n, a = n + "s") => `${ft(t)} ${t === 1 ? n : a}`, oi = (t, n) => [t && si(t, "photo"), n && si(n, "video")].filter(Boolean).join(" and ");
var Eg = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Tg = /* @__PURE__ */ M("<section><!> <!></section>");
function Li(t, n) {
  let a = re(n, "title", 3, ""), r = re(n, "middle", 3, !1);
  var s = Tg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Eg(), w = f(d);
      I(() => N(w, a())), b(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = h(l, 2);
  So(c, () => n.children), Rn(s, (u) => Pn?.(u)), I(() => o = Ye(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), b(t, s);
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
function jg(t, n) {
  Dt(n, !0);
  const a = (i) => {
    var c = Ag(), u = f(c);
    I(
      (d) => {
        ge(c, "title", n.batch.source), N(u, d);
      },
      [() => hl(n.batch.source)]
    ), b(i, c);
  }, r = /* @__PURE__ */ F(() => n.batch.summary), s = /* @__PURE__ */ F(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ F(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      oi(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ea(e(r).bytes)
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
  Li(t, {
    middle: !0,
    children: (i, c) => {
      var u = Dg(), d = Xe(u);
      let w;
      var v = h(f(d));
      {
        var p = (C) => {
          var L = Rg();
          b(C, L);
        }, x = (C) => {
          var L = Pg();
          b(C, L);
        };
        K(v, (C) => {
          e(r).complete ? C(p) : C(x, -1);
        });
      }
      var _ = h(d, 2);
      {
        var g = (C) => {
          var L = zg(), E = h(Xe(L), 2), B = h(f(E));
          a(B), b(C, L);
        }, k = (C) => {
          var L = Og(), E = h(Xe(L), 2), B = f(E);
          a(B), b(C, L);
        }, S = (C) => {
          var L = Ng(), E = h(Xe(L), 2), B = f(E), W = h(B);
          a(W);
          var G = h(W), U = h(E, 2), oe = f(U);
          St(oe, 17, () => e(r).problems, (ee) => ee.name + ee.why, (ee, ue) => {
            var q = Cg(), Y = f(q), ne = f(Y), Z = h(Y, 2), fe = f(Z);
            I(() => {
              N(ne, e(ue).name), N(fe, e(ue).why);
            }), b(ee, q);
          });
          var ce = h(oe, 2);
          {
            var $ = (ee) => {
              var ue = Lg(), q = f(ue);
              I((Y) => N(q, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), b(ee, ue);
            };
            K(ce, (ee) => {
              e(r).problem_count > e(r).problems.length && ee($);
            });
          }
          I(
            (ee) => {
              N(B, `${ee ?? ""} in `), N(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => si(e(r).problem_count, "file")]
          ), b(C, L);
        };
        K(_, (C) => {
          e(r).complete ? C(g) : e(r).checked ? C(S, -1) : C(k, 1);
        });
      }
      var R = h(_, 2);
      St(R, 21, () => e(l), ([C, L]) => C, (C, L) => {
        var E = /* @__PURE__ */ F(() => cs(e(L), 2));
        let B = () => e(E)[0], W = () => e(E)[1];
        var G = Ig(), U = f(G), oe = f(U), ce = h(U), $ = f(ce);
        I(() => {
          N(oe, B()), N($, W());
        }), b(C, G);
      });
      var O = h(R, 2), D = f(O), T = h(D, 2), z = f(T);
      I(() => {
        w = Ye(d, 0, "mark svelte-7wjaef", null, w, { bad: !e(r).complete }), N(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", D, function(...C) {
        n.onread?.apply(this, C);
      }), X("click", T, () => {
        n.onread(), location.assign("/");
      }), b(i, u);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
const ya = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
ya && addEventListener("photosback", () => {
  const t = as.pop();
  ya.over(as.length), t?.();
});
function Fg(t) {
  const n = () => t();
  return as.push(n), ya.over(as.length), () => {
    const a = as.indexOf(n);
    a < 0 || (as.splice(a, 1), ya.over(as.length));
  };
}
function po(t) {
  if (ya) return Fg(t);
  const { CloseWatcher: n } = (
    /** @type {any} */
    globalThis
  );
  if (!n || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new n();
  return a.onclose = t, () => a.destroy();
}
const Bg = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function gl(t) {
  const n = (
    /** @type {HTMLElement} */
    t.target
  ), a = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (n instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = $s(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Bg[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = $s(d)[$s(d).indexOf(n) + u];
    else if (d) {
      const w = $s(d);
      i = o[o.indexOf(u > 0 ? w[w.length - 1] : w[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const w = [...a.querySelectorAll("[data-col]")], v = w[w.indexOf(s) + u], p = v ? $s(v) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function $s(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Qo(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function js(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Hg = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), qg = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ni(t, n) {
  Dt(n, !0);
  let a = re(n, "items", 19, () => []), r = re(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  zt(() => {
    m(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), m(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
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
  St(c, 21, a, (d) => d.label, (d, w) => {
    var v = Hg(), p = f(v), x = f(p);
    I(() => N(x, e(w).label)), X("click", v, () => i(e(w))), b(d, v);
  }), Yn(c, (d) => m(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), I(() => u = Vt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    gl?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => Qo, () => ({ duration: 140 })), ka(2, c, () => Qo, () => ({ duration: 90 })), b(t, c), jt();
}
qt(["keydown", "contextmenu", "click"]);
var Wg = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Ug = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Tl(t, n) {
  Dt(n, !0);
  let a = re(n, "no", 3, "Keep reviewing"), r = re(n, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Ug(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  So(u, () => n.children);
  var d = h(u, 2), w = f(d);
  {
    var v = (g) => {
      var k = Wg(), S = f(k);
      I(() => N(S, a())), X("click", k, function(...R) {
        n.onno?.apply(this, R);
      }), b(g, k);
    };
    K(w, (g) => {
      a() && g(v);
    });
  }
  var p = h(w, 2);
  let x;
  var _ = f(p);
  Rn(o, (g) => Pn?.(g)), Yn(o, (g) => m(s, g), () => e(s)), I(() => {
    ge(o, "aria-label", n.title), N(c, n.title), x = Ye(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), N(_, n.yes);
  }), Ot("cancel", o, (g) => {
    g.preventDefault(), n.onno();
  }), X("click", o, (g) => g.target === e(s) && n.onno()), X("keydown", o, (g) => g.stopPropagation()), X("click", p, function(...g) {
    n.onyes?.apply(this, g);
  }), b(t, o), jt();
}
qt(["click", "keydown"]);
const Zr = 236, Yg = 300, Ts = 6, Bo = 8, li = 12, Kg = 42, bc = 58, Md = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function Ed(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: Sd(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Gg(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = yc(a, s, r, n)), s = [];
  }, l = Ed(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((w) => w.index ?? []));
    a.push({ day: i, top: r, height: bc, indices: u }), r += bc;
    for (const d of c) {
      const w = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([w], n) < Zr * 0.8) {
        o();
        const x = [[]];
        for (const g of d.items)
          Qr([{ unit: d, items: x.at(-1) }], n) <= Zr && x.push([]), x.at(-1).push(g);
        const _ = Qr([{ unit: d, items: x[0] }], n);
        x.forEach((g, k) => {
          const S = k === x.length - 1;
          r = yc(a, [{ unit: d, items: g, first: !k, last: S }], r, n, _);
        });
        continue;
      }
      const v = Qr(s, n), p = Qr([...s, w], n);
      s.length && p < Zr && Zr / p > v / Zr && o(), s.push(w), Qr(s, n) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ps = (t) => t.unit.items.length > 1;
function Td(t, n) {
  return Ps(t) || Ps(n) ? li : Ts;
}
function Qr(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= Ts * (s.items.length - 1) + (Ps(s) ? Bo * 2 : 0), o && (a -= Td(t[o - 1], s));
    for (const l of s.items) r += Md(l);
  }), r ? a / r : 1 / 0;
}
function yc(t, n, a, r, s = 0) {
  const o = Qr(n, r), l = s ? Math.min(o, s) : o <= Yg ? o : Zr, i = Math.round(l), c = n.some(Ps), { first: u, last: d } = n[0], w = c && u ? Kg : 0, v = d ? Bo : Ts;
  c && t.at(-1)?.panels?.length === 0 && (a += li - Ts);
  const p = [], x = [];
  let _ = 0;
  n.forEach((k, S) => {
    S && (_ += Td(n[S - 1], k));
    const R = Math.round(_);
    if (Ps(k) && (_ += Bo), k.items.forEach((O, D) => {
      D && (_ += Ts);
      const T = Math.round(_);
      _ += Md(O) * l, p.push({ index: O.index, twin: O.twin, x: T, y: w, w: Math.round(_) - T, h: i });
    }), Ps(k)) {
      _ += Bo;
      const { g: O, size: D } = k.unit, T = s ? r : Math.round(_) - R;
      x.push({ g: O, size: D, x: R, w: T, h: w + i + v, label: u, last: d });
    }
  });
  const g = w + i + (c ? v : 0);
  return t.push({ top: a, height: g, tiles: p, panels: x }), a + g + (c ? d ? li : 0 : Ts);
}
function Xg(t, n, a) {
  const r = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === n));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === n) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? n;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return n;
  const l = r[s].find((c) => c.index === n), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Vg(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Al(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const Ho = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function Ad(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Jg = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function xc(t, n, a, r = Ad(n)) {
  const s = n.filter((l) => Ho[t].has(l, r, a)), o = Ed(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Zg(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ii(t) {
  try {
    const n = Uint8Array.from(atob(t), (W) => W.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, w = r >> 15, v = Math.max(3, w ? c ? 5 : 7 : r & 7), p = Math.max(3, w ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, _ = 0;
    const g = (W, G, U) => {
      const oe = [];
      for (let ce = 0; ce < G; ce++)
        for (let $ = ce ? 0 : 1; $ * G < W * (G - ce); $++) {
          const ee = n[x + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          oe.push((ee / 7.5 - 1) * U);
        }
      return oe;
    }, k = g(v, p, i), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), O = v / p, D = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), T = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = D, z.height = T;
    const C = z.getContext("2d", { willReadFrequently: !0 }), L = C.createImageData(D, T), E = [], B = [];
    for (let W = 0, G = 0; W < T; W++)
      for (let U = 0; U < D; U++, G += 4) {
        let oe = s, ce = o, $ = l;
        for (let Y = 0; Y < v; Y++) E[Y] = Math.cos(Math.PI / D * (U + 0.5) * Y);
        for (let Y = 0; Y < p; Y++) B[Y] = Math.cos(Math.PI / T * (W + 0.5) * Y);
        for (let Y = 0, ne = 0; Y < p; Y++)
          for (let Z = Y ? 0 : 1; Z * p < v * (p - Y); Z++, ne++)
            oe += k[ne] * E[Z] * B[Y] * 2;
        for (let Y = 0, ne = 0; Y < 3; Y++)
          for (let Z = Y ? 0 : 1; Z < 3 - Y; Z++, ne++) {
            const fe = E[Z] * B[Y] * 2;
            ce += S[ne] * fe, $ += R[ne] * fe;
          }
        const ee = oe - 2 / 3 * ce, ue = (3 * oe - ee + $) / 2, q = ue - $;
        L.data[G] = Math.max(0, Math.min(255, Math.round(255 * ue))), L.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), L.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), L.data[G + 3] = 255;
      }
    return C.putImageData(L, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Qg = /* @__PURE__ */ M("<span> </span>"), $g = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), ep = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function tp(t, n) {
  Dt(n, !0);
  const a = /* @__PURE__ */ F(() => [
    n.best && "Best",
    Zo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = ep();
  let s, o;
  var l = f(r), i = f(l), c = h(l, 2);
  St(c, 20, () => e(a), (p) => p, (p, x) => {
    var _ = Qg();
    let g;
    var k = f(_);
    I(
      (S) => {
        g = Ye(_, 1, "svelte-1q5l86f", null, g, S), N(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Zo(n.shot) })
      ]
    ), b(p, _);
  });
  var u = h(c, 2), d = f(u);
  {
    var w = (p) => {
      var x = fn("Discard");
      b(p, x);
    }, v = (p) => {
      var x = $g(), _ = Xe(x), g = f(_);
      I(() => N(g, n.shot.old ? "Turned down before" : "Discarded")), b(p, x);
    };
    K(d, (p) => {
      n.kept ? p(w) : p(v, -1);
    });
  }
  I(
    (p, x) => {
      s = Ye(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), ge(r, "data-shot", n.shot.s), ge(r, "data-at", n.box.index), o = Vt(r, "", o, p), ge(l, "aria-label", n.shot.files[0]), ge(i, "src", x), ge(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Ii(n.shot.th)})` : null
      }),
      () => ai(n.shot)
    ]
  ), X("contextmenu", r, function(...p) {
    n.onmenu?.apply(this, p);
  }), X("click", l, function(...p) {
    n.onopen?.apply(this, p);
  }), X("click", u, function(...p) {
    n.onflip?.apply(this, p);
  }), b(t, r), jt();
}
qt(["contextmenu", "click"]);
var np = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), ap = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), rp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), sp = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), op = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), lp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), ip = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), cp = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), up = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function dp(t, n) {
  Dt(n, !0);
  const a = 15, r = /* @__PURE__ */ F(() => n.members[n.index]), s = /* @__PURE__ */ F(() => e(r).twin ?? n.group.find((ie) => ie.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const ie = n.members.findIndex((Ke) => Ke.g === e(r).g), me = n.members.filter((Ke) => Ke.g === e(r).g).length, Ve = me > a ? n.index : ie + Math.floor((me - 1) / 2), $e = Math.max(0, Math.min(Ve - Math.floor(a / 2), n.members.length - a));
    return n.members.slice($e, $e + a).map((Ke, Ce) => ({ item: Ke, at: $e + Ce }));
  }), l = /* @__PURE__ */ F(() => n.members.map((ie, me) => ({ item: ie, at: me })).filter(({ item: ie, at: me }) => Math.abs(me - n.index) < 2 || ie.g === e(r).g && Math.abs(me - n.index) < 12));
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
  let w = /* @__PURE__ */ V(null);
  zt(() => {
    n.index, e(w)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = up(), p = f(v), x = f(p), _ = f(x), g = h(x, 2), k = f(g), S = h(g, 2);
  {
    var R = (ie) => {
      var me = np(), Ve = f(me);
      I(($e) => N(Ve, $e), [() => Zo(e(r))]), b(ie, me);
    }, O = /* @__PURE__ */ F(() => Zo(e(r)));
    K(S, (ie) => {
      e(O) && ie(R);
    });
  }
  var D = h(S, 4), T = f(D), z = h(D, 2);
  Rn(z, (ie) => Pn?.(ie));
  var C = h(p, 2), L = f(C);
  Rn(L, (ie) => Pn?.(ie));
  var E = h(L, 2);
  let B;
  var W = f(E);
  St(W, 21, () => e(l), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    const Ke = /* @__PURE__ */ F(() => u(Ve()));
    var Ce = ap();
    let Qe, Ee;
    I(
      (Je, ot) => {
        ge(Ce, "src", Je), Qe = Ye(Ce, 1, "svelte-nogjv9", null, Qe, { now: $e() === n.index }), Ee = Vt(Ce, "", Ee, ot);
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
  var G = h(W, 2);
  {
    var U = (ie) => {
      var me = rp();
      b(ie, me);
    };
    K(G, (ie) => {
      e(s) && ie(U);
    });
  }
  var oe = h(E, 2);
  {
    var ce = (ie) => {
      const me = /* @__PURE__ */ F(() => u(e(s)));
      var Ve = sp(), $e = f(Ve), Ke = f($e);
      let Ce;
      var Qe = h($e, 2), Ee = f(Qe);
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
  var $ = h(oe, 2);
  Rn($, (ie) => Pn?.(ie));
  var ee = h(C, 2), ue = f(ee);
  St(ue, 21, () => e(o), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    var Ke = op();
    let Ce;
    var Qe = f(Ke);
    I(
      (Ee) => {
        Ce = Ye(Ke, 1, "small svelte-nogjv9", null, Ce, {
          now: $e() === n.index,
          out: !n.kept[Ve().s],
          linked: $e() > 0 && n.members[$e() - 1].g === Ve().g
        }), ge(Ke, "aria-label", Ve().files[0]), ge(Qe, "src", Ee);
      },
      [() => ai(Ve())]
    ), X("click", Ke, () => n.ongo($e() - n.index)), b(ie, Ke);
  }), Yn(ue, (ie) => m(w, ie), () => e(w));
  var q = h(ue, 2), Y = f(q);
  {
    var ne = (ie) => {
      var me = ip(), Ve = f(me);
      {
        var $e = (Ce) => {
          var Qe = lp(), Ee = h(Xe(Qe));
          I(() => N(Ee, ` of ${n.group.length ?? ""}`)), b(Ce, Qe);
        }, Ke = (Ce) => {
          var Qe = fn();
          I((Ee) => N(Qe, `${Ee ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), b(Ce, Qe);
        };
        K(Ve, (Ce) => {
          n.best ? Ce($e) : Ce(Ke, -1);
        });
      }
      b(ie, me);
    };
    K(Y, (ie) => {
      n.group.length > 1 && ie(ne);
    });
  }
  var Z = h(Y, 2);
  let fe;
  var Se = f(Z), ve = h(Z, 2), he = f(ve), ye = h(he), We = f(ye), Q = h(ve, 2);
  {
    var _e = (ie) => {
      var me = cp();
      X("click", me, function(...Ve) {
        n.onbest?.apply(this, Ve);
      }), b(ie, me);
    };
    K(Q, (ie) => {
      n.group.length > 1 && ie(_e);
    });
  }
  Rn(q, (ie) => Pn?.(ie)), Yn(v, (ie) => m(d, ie), () => e(d)), I(
    (ie, me, Ve, $e) => {
      ge(v, "aria-label", e(r).files[0]), N(_, ie), N(k, `${me ?? ""}${Ve ?? ""} · ${$e ?? ""}`), N(T, `${n.index + 1} of ${n.members.length ?? ""}`), L.disabled = n.index === 0, B = Ye(E, 1, "svelte-nogjv9", null, B, { out: !n.kept[e(r).s] }), $.disabled = n.index === n.members.length - 1, fe = Ye(Z, 1, "state svelte-nogjv9", null, fe, { gone: !n.kept[e(r).s] }), N(Se, n.kept[e(r).s] ? "Keeping" : "Discarded"), N(he, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), N(We, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ri(Sd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ea(e(r).bytes)
    ]
  ), Ot("cancel", v, (ie) => {
    ie.preventDefault(), n.onclose();
  }), Ot("wheel", v, (ie) => ie.preventDefault()), X("click", z, function(...ie) {
    n.onclose?.apply(this, ie);
  }), X("click", L, () => n.ongo(-1)), Ir(W, "clientWidth", (ie) => m(i, ie)), Ir(W, "clientHeight", (ie) => m(c, ie)), X("click", $, () => n.ongo(1)), X("click", ve, function(...ie) {
    n.onflip?.apply(this, ie);
  }), b(t, v), jt();
}
qt(["click"]);
var fp = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), vp = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), hp = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), gp = /* @__PURE__ */ M("<div><!></div>"), pp = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), mp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), wp = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), _p = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), bp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), yp = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), kc = /* @__PURE__ */ M("<li> </li>"), xp = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), kp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Sp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Mp = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ep = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Tp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ap(t, n) {
  Dt(n, !0);
  let a = re(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Ut({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), w = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), v = !1, p = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ V([]), g = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ V(0), S = /* @__PURE__ */ V(0), R = /* @__PURE__ */ V(800), O = /* @__PURE__ */ V(56);
  const D = /* @__PURE__ */ F(() => Ad(e(s))), T = /* @__PURE__ */ F(() => new Set([...e(D).values()].filter((le) => le.length > 1).map((le) => Al(le).s))), z = /* @__PURE__ */ F(() => Gg(e(u), e(k))), C = /* @__PURE__ */ F(() => e(z).rows.filter((le) => le.top + le.height > e(S) - r && le.top < e(S) + e(R) + r)), L = /* @__PURE__ */ F(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const te of e(s))
      e(o)[te.s] ? (le.keeping += 1, le.bytes += te.bytes, te.k === "video" && (le.videos += 1)) : te.old || (le.discarding += 1);
    return le;
  }), E = /* @__PURE__ */ F(() => oi(e(L).keeping - e(L).videos, e(L).videos)), B = /* @__PURE__ */ F(() => Object.keys(Ho).map((le) => [
    le,
    e(s).reduce((te, Ae) => te + (Ho[le].has(Ae, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function W() {
    try {
      m(s, Jg((await Aa.shots()).shots)), m(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? m(u, xc(e(c), e(s), e(o))) : await ce(U.view ?? e(c)), m(l, !0);
    } catch (le) {
      m(i, le.message, !0);
    }
  }
  const G = "photos.import.places";
  let U = {};
  const oe = () => {
    e(l) && (U = {
      ...U,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(U)));
  };
  wn(() => {
    const le = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    le.of === n.batch.created_at && (U = le), W();
  });
  async function ce(le) {
    oe();
    const te = le === e(c) && e(l) ? 0 : U[le] ?? 0;
    m(c, le, !0), m(u, xc(le, e(s), e(o), e(D))), m(d, 0), m(w, v = !1, !0), await Nr(), scrollTo(0, te);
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
        m(i, "");
      } catch (te) {
        await W(), m(i, `That was not saved. ${te.message}`);
      }
    });
  }
  function ue(le) {
    const te = le.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return te.length ? (m(_, [
      ...e(_),
      te.map(([Ae, De]) => [Ae, !De])
    ]), ee(te), !0) : !1;
  }
  function q() {
    const le = e(_).at(-1);
    if (!le) return;
    m(_, e(_).slice(0, -1)), ee(le);
    const te = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    te >= 0 && Se(te);
  }
  const Y = (le, te) => ue(e(D).get(le).map((Ae) => [Ae, te]));
  function ne(le) {
    const te = Al(e(D).get(le));
    ue(e(D).get(le).map((Ae) => [Ae, Ae === te])), e(p) && e(u).includes(te) && Se(e(u).indexOf(te));
  }
  function Z(le) {
    m(d, le, !0), v = m(p, !0);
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
    m(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), m(w, v = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const te = ve(e(d));
    if (!te) return;
    const Ae = e(O) + 30;
    te.top < scrollY ? scrollTo({ top: te.top - 12 }) : te.top + te.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: te.top + te.height + Ae - innerHeight + 90 });
  }
  const ve = (le) => e(z).rows.find((te) => te.tiles?.some((Ae) => Ae.index === le));
  function he() {
    const le = ve(e(d)), te = le && le.top + e(O) + 30 - scrollY;
    return v && le && te + le.height > e(O) && te < innerHeight;
  }
  function ye(le) {
    if (!le.movementX && !le.movementY) return;
    const te = le.target.closest("[data-shot]");
    te && (m(d, Number(te.dataset.at), !0), v = !0, m(w, !1));
  }
  function We(le) {
    if (e(x) || e(g) || !e(u).length || le.altKey || le.metaKey) return;
    const te = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (te !== "z") return;
      q();
    } else if (te === "Escape") m(p, !1);
    else if (te === "?") m(x, "keys");
    else if (te === "u") q();
    else {
      if ((te === "Enter" || te === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Q.has(te)) {
        if (!e(p) && !he()) Se(ie());
        else if (e(p) && (te === "ArrowUp" || te === "ArrowDown"))
          Se(Vg(e(u), e(d), te === "ArrowDown" ? 1 : -1));
        else if (te.startsWith("Arrow")) Se(Xg(e(z).rows, e(d), te));
        else if (te === "Enter" || te === " ")
          m(p, !e(p)), m(w, !0);
        else if (te === "a") Y(Ae.g, !0);
        else if (te === "b") ne(Ae.g);
        else if (te === "k") ue([[Ae, !0]]);
        else if ((te === "x" || te === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (te === "x" || te === "Delete") {
          const De = e(o)[Ae.s];
          ue([[Ae, !De]]), De && e(p) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !le.ctrlKey && te.length === 1 && m(w, v, !0), le.preventDefault();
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
      return e(O);
    },
    set height(le) {
      m(O, le, !0);
    },
    children: (le, te) => {
      var Ae = $n(), De = Xe(Ae);
      St(De, 17, () => e(B), ([ct, xt]) => ct, (ct, xt) => {
        var He = /* @__PURE__ */ F(() => cs(e(xt), 2));
        let Le = () => e(He)[0], ut = () => e(He)[1];
        var mt = $n(), Mt = Xe(mt);
        {
          var vt = (J) => {
            var xe = fp();
            let Be;
            var et = f(xe), wt = h(et), _t = f(wt);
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
  var Ke = h($e, 2);
  let Ce;
  var Qe = f(Ke);
  let Ee;
  St(Qe, 21, () => e(C), (le) => le.top, (le, te) => {
    var Ae = $n(), De = Xe(Ae);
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
              const Tt = /* @__PURE__ */ F(() => me(e(J)));
              var Ne = hp(), gt = Xe(Ne), Nt = f(gt), Pt = f(Nt), kt = h(Nt, 2);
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
              var Oe = h(gt, 2);
              {
                var Ge = (Pe) => {
                  var rt = vp(), it = Xe(rt), tt = h(it, 2), bt = h(tt, 2);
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
        var Mt = h(mt, 2);
        St(Mt, 17, () => e(te).tiles, (vt) => vt.twin ? `twin ${vt.x}` : e(u)[vt.index].s, (vt, J) => {
          var xe = $n(), Be = Xe(xe);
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
              const lt = /* @__PURE__ */ F(() => e(u)[e(J).index]);
              {
                let Tt = /* @__PURE__ */ F(() => e(T).has(e(lt).s)), Ne = /* @__PURE__ */ F(() => e(w) && e(d) === e(J).index);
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
                    gt.preventDefault(), m(d, e(J).index, !0), m(g, { x: gt.clientX, y: gt.clientY, shot: e(lt) });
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
        var mt = f(Le), Mt = h(mt), vt = f(Mt);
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
  var Je = h(Qe, 2);
  {
    var ot = (le) => {
      var te = _p(), Ae = f(te);
      I(() => N(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), b(le, te);
    };
    K(Je, (le) => {
      e(l) && !e(u).length && le(ot);
    });
  }
  var yt = h(Ke, 2);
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
      var ct = h(Ae, 2), xt = f(ct);
      let He;
      var Le = h(f(xt)), ut = f(Le), mt = h(Le, 4);
      let Mt;
      var vt = f(mt), J = h(xt, 2), xe = h(J, 2), Be = h(xe, 2), et = h(Be, 2), wt = f(et);
      Rn(ct, (_t) => Pn?.(_t)), I(
        (_t, lt, Tt) => {
          He = Vt(xt, "", He, _t), N(ut, lt), Mt = Ye(mt, 1, "svelte-1bn1j5r", null, Mt, { some: e(L).discarding }), N(vt, Tt), Be.disabled = !e(_).length, et.disabled = !e(l), N(wt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(L).keeping),
          () => ft(e(L).discarding)
        ]
      ), X("click", J, () => m(x, "cancel")), X("click", xe, () => m(x, "keys")), X("click", Be, q), X("click", et, () => m(x, "add")), b(le, te);
    };
    K(yt, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var Ze = h(yt, 2);
  {
    var pe = (le) => {
      {
        let te = /* @__PURE__ */ F(() => fe(e(g).shot));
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
          onclose: () => m(g, null)
        });
      }
    };
    K(Ze, (le) => {
      e(g) && le(pe);
    });
  }
  var be = h(Ze, 2);
  {
    var Te = (le) => {
      const te = /* @__PURE__ */ F(() => e(D).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ F(() => e(T).has(e(u)[e(d)].s));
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
          onclose: () => m(p, !1)
        });
      }
    };
    K(be, (le) => {
      e(p) && e(u)[e(d)] && le(Te);
    });
  }
  var je = h(be, 2);
  {
    var at = (le) => {
      {
        let te = /* @__PURE__ */ F(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ F(() => e(E) ? `Add ${e(E)}` : "Finish");
        Tl(le, {
          get title() {
            return e(te);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => m(x, ""),
          onyes: async () => {
            m(x, ""), await $, n.onadd();
          },
          children: (De, ct) => {
            var xt = xp(), He = f(xt);
            {
              var Le = (xe) => {
                var Be = kc(), et = f(Be);
                I((wt) => N(et, `${wt ?? ""} will be copied into the library.`), [() => ea(e(L).bytes)]), b(xe, Be);
              };
              K(He, (xe) => {
                e(E) && xe(Le);
              });
            }
            var ut = h(He, 2);
            {
              var mt = (xe) => {
                var Be = kc(), et = f(Be);
                I((wt) => N(et, `The ${wt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(L).discarding)]), b(xe, Be);
              };
              K(ut, (xe) => {
                e(L).discarding && xe(mt);
              });
            }
            var Mt = h(ut, 2), vt = h(f(Mt)), J = f(vt);
            I(
              (xe) => {
                ge(vt, "title", n.batch.source), N(J, xe);
              },
              [() => hl(n.batch.source)]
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
        onno: () => m(x, ""),
        get onyes() {
          return n.oncancel;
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
        onno: () => m(x, ""),
        onyes: () => m(x, ""),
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
              var Le = /* @__PURE__ */ F(() => cs(He, 2));
              let ut = () => e(Le)[0], mt = () => e(Le)[1];
              var Mt = Mp(), vt = Xe(Mt);
              St(vt, 20, () => ut().split(" "), (Be) => Be, (Be, et) => {
                var wt = Sp(), _t = f(wt);
                I(() => N(_t, et)), b(Be, wt);
              });
              var J = h(vt, 2), xe = f(J);
              I(() => N(xe, mt())), b(xt, Mt);
            }
          ), b(te, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(je, (le) => {
      e(x) === "add" ? le(at) : e(x) === "cancel" ? le(pt, 1) : e(x) === "keys" && le(Rt, 2);
    });
  }
  I(() => {
    Ce = Vt(Ke, "", Ce, { "padding-top": `${e(O) + 30}px` }), Ee = Vt(Qe, "", Ee, { height: `${e(z).height ?? ""}px` });
  }), oh("y", () => e(S), (le) => m(S, le, !0)), hd("innerHeight", (le) => m(R, le, !0)), X("pointermove", Qe, ye), Ir(Qe, "clientWidth", (le) => m(k, le)), b(t, Ve), jt();
}
qt(["click", "pointermove"]);
var Rp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Pp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), zp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Op = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Cp(t, n) {
  Dt(n, !0);
  let a = re(n, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    m(s, (await Aa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    m(o, !0), m(i, "");
    try {
      const v = (await Aa.pick()).path;
      v && (m(r, v, !0), await Nr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      m(i, v.message, !0);
    } finally {
      m(o, !1);
    }
  }
  async function w(v) {
    m(l, v, !0), m(i, ""), await n.onscan(v), m(l, "");
  }
  Li(t, {
    title: "Where are the new photos?",
    children: (v, p) => {
      var x = Op(), _ = h(Xe(x), 2);
      St(
        _,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, B) => {
          var W = Rp(), G = h(f(W), 2), U = f(G), oe = f(U), ce = h(U, 2), $ = f(ce), ee = h(G, 2), ue = f(ee);
          I(
            (q, Y) => {
              W.disabled = !!e(l), ge(W, "title", e(B).path), N(oe, e(B).label || "Card"), N($, `${q ?? ""} · ${Y ?? ""} on it`), N(ue, e(l) === e(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => hl(e(B).path, 40),
              () => ea(e(B).used)
            ]
          ), X("click", W, () => w(e(B).path)), b(E, W);
        },
        (E) => {
          var B = Pp(), W = f(B);
          I(() => N(W, e(s) ? "Put a card in and it will show up here." : "")), b(E, B);
        }
      );
      var g = h(_, 2), k = h(f(g), 2), S = f(k);
      cl(S, !0);
      var R = h(S, 2), O = f(R), D = h(R, 2);
      let T;
      var z = f(D);
      Yn(D, (E) => m(c, E), () => e(c));
      var C = h(g, 2);
      {
        var L = (E) => {
          var B = zp(), W = f(B);
          I(() => N(W, e(i) || a())), b(E, B);
        };
        K(C, (E) => {
          (e(i) || a()) && E(L);
        });
      }
      I(
        (E, B) => {
          ge(S, "title", e(r)), R.disabled = e(o), N(O, e(o) ? "Choosing…" : "Choose…"), T = Ye(D, 1, "menu", null, T, E), D.disabled = B, N(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", g, (E) => {
        E.preventDefault(), w(e(r));
      }), gs(S, () => e(r), (E) => m(r, E)), X("click", R, d), b(v, x);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
var Lp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Np = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ip = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Dp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), jp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Fp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Bp = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Hp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), qp = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Wp = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Up(t, n) {
  Dt(n, !0);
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
  ], s = /* @__PURE__ */ F(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ F(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ F(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? ea(x) : ft(x), d = /* @__PURE__ */ F(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), w = /* @__PURE__ */ F(() => e(d) > 0.05 ? Mg(e(l).left) : ""), v = /* @__PURE__ */ F(() => r.filter(([x]) => x === "new" || n.batch?.counts[x])), p = /* @__PURE__ */ F(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ F(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Li(t, {
      get title() {
        return e(x);
      },
      children: (_, g) => {
        var k = Wp(), S = Xe(k), R = f(S), O = h(S, 2);
        {
          var D = (T) => {
            var z = qp(), C = Xe(z);
            go(C, () => e(i), (q) => {
              var Y = Lp();
              let ne;
              var Z = f(Y);
              let fe;
              I(
                (Se) => {
                  ne = Ye(Y, 1, "track svelte-1p70u5a", null, ne, { unknown: n.running && !e(d) }), ge(Y, "aria-label", a[e(o)[e(i)]]), ge(Y, "aria-valuenow", Se), fe = Vt(Z, "", fe, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), b(q, Y);
            });
            var L = h(C, 2), E = f(L), B = f(E), W = h(E, 2), G = f(W), U = h(L, 2);
            St(U, 22, () => e(o), (q) => q, (q, Y, ne) => {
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
              var ye = h(Se);
              I(() => {
                ge(Z, "aria-current", e(ne) === e(i) ? "step" : void 0), fe = Ye(Z, 1, "svelte-1p70u5a", null, fe, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !n.running
                }), N(ye, ` ${a[Y] ?? ""}`);
              }), b(q, Z);
            });
            var oe = h(U, 2);
            {
              var ce = (q) => {
                var Y = jp(), ne = f(Y), Z = f(ne), fe = f(Z), Se = h(Z), ve = f(Se), he = h(ne, 2);
                St(he, 17, () => e(v), ([ye, We]) => ye, (ye, We) => {
                  var Q = /* @__PURE__ */ F(() => cs(e(We), 2));
                  let _e = () => e(Q)[0], ie = () => e(Q)[1];
                  var me = Dp(), Ve = f(me), $e = f(Ve), Ke = h(Ve), Ce = f(Ke);
                  I(
                    (Qe) => {
                      Ye(me, 1, dl(_e()), "svelte-1p70u5a"), N($e, Qe), N(Ce, ie());
                    },
                    [
                      () => n.batch?.files ? ft(n.batch.counts[_e()] ?? 0) : "–"
                    ]
                  ), b(ye, me);
                }), I(
                  (ye, We) => {
                    N(fe, ye), N(ve, `found${We ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? ft(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${ea(n.batch.bytes)}` : ""
                  ]
                ), b(q, Y);
              };
              K(oe, (q) => {
                e(s) || q(ce);
              });
            }
            var $ = h(oe, 2);
            {
              var ee = (q) => {
                var Y = Fp(), ne = h(f(Y), 2);
                X("click", ne, function(...Z) {
                  n.onstop?.apply(this, Z);
                }), b(q, Y);
              }, ue = (q) => {
                var Y = Hp(), ne = f(Y);
                let Z;
                var fe = f(ne), Se = h(ne, 2);
                {
                  var ve = (ye) => {
                    var We = Bp();
                    X("click", We, function(...Q) {
                      n.oncancel?.apply(this, Q);
                    }), b(ye, We);
                  };
                  K(Se, (ye) => {
                    e(s) || ye(ve);
                  });
                }
                var he = h(Se, 2);
                I(
                  (ye) => {
                    Z = Ye(ne, 1, "svelte-1p70u5a", null, Z, ye), N(fe, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), X("click", he, function(...ye) {
                  n.oncontinue?.apply(this, ye);
                }), b(q, Y);
              };
              K($, (q) => {
                n.running ? q(ee) : q(ue, -1);
              });
            }
            I(
              (q) => {
                N(B, `${q ?? ""} `), N(G, n.running ? e(w) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), b(T, z);
          };
          K(O, (T) => {
            n.running !== "drop" && T(D);
          });
        }
        I(
          (T) => {
            ge(S, "title", n.batch?.source), N(R, `${T ?? ""} `);
          },
          [
            () => n.batch ? hl(n.batch.source, 72) : ""
          ]
        ), b(_, k);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
qt(["click"]);
var Yp = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Kp = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Gp = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Xp(t, n) {
  Dt(n, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Ut(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => e(a)?.batch ?? null), i = /* @__PURE__ */ F(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      m(a, await Aa.status(), !0), m(r, "");
    } catch (_) {
      m(r, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (g) {
      await c(), m(r, g.message, !0);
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
    m(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var w = $n(), v = Xe(w);
  {
    var p = (_) => {
      {
        let g = /* @__PURE__ */ F(() => e(a).error || e(r));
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
    }, x = (_) => {
      var g = Gp(), k = Xe(g);
      Mo(k, {});
      var S = h(k, 2), R = f(S);
      {
        var O = (L) => {
          var E = Yp(), B = f(E);
          I(() => N(B, e(r) || "Loading…")), b(L, E);
        }, D = (L) => {
          var E = Kp();
          b(L, E);
        }, T = (L) => {
          {
            let E = /* @__PURE__ */ F(() => e(r) || e(a).error);
            Cp(L, {
              onscan: (B) => u(() => Aa.scan(B)),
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
        }, C = (L) => {
          {
            let E = /* @__PURE__ */ F(() => e(i) === "start" ? null : e(l)), B = /* @__PURE__ */ F(() => e(r) || e(a).error);
            Up(L, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(B);
              },
              onstop: () => u(Aa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Aa.add() : Aa.scan()),
              oncancel: () => u(Aa.drop)
            });
          }
        };
        K(R, (L) => {
          e(a) === null ? L(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? L(T, 2) : e(i) === "done" && !e(a).running ? L(z, 3) : L(C, -1) : L(D, 1);
        });
      }
      b(_, g);
    };
    K(v, (_) => {
      e(i) === "review" && !e(a).running ? _(p) : _(x, -1);
    });
  }
  b(t, w), jt();
}
class Vp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = Du(a);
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
  constructor(n, a) {
    let r = Jp.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Zp.has(o.trim())) ? n : `(${n})`;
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
    toRule: (t) => ({ column: "dir_segment", op: "=", value: t.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (t) => t.key === "" ? "(no extension)" : t.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (t) => ({ column: "ext", op: "=", value: t.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (t) => t.key === "unknown" ? "unknown" : t.key.startsWith(">") ? `over ${t.key.slice(1)} px` : `${t.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (t) => t.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : t.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(t.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (t) => ({ column: "dims", op: "=", value: t.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (t) => t.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (t) => ({
      column: "camera",
      op: "=",
      value: t.key === "exif camera" ? 1 : 0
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
    toRule: (t, n) => ({
      column: "dir_under",
      op: "=",
      value: n ? `${Fs}\\${n}\\${t.key}` : `${Fs}\\${t.key}`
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
    toRule: (t) => ({ column: "dir_under", op: "=", value: t.key })
  }
];
function Rd(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = Fs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Di(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function $p(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Mc = { width: "wide", height: "tall", long_edge: "on the long side" };
function $o(t) {
  const { column: n, op: a, value: r } = t;
  if (n in Mc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Mc[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function e1(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function Pd(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && e1(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const zo = (t, n = $t, a = $t, r = $t, s = $t) => {
  var o = t1(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), w = h(u, 2), v = f(w);
  I(
    (p, x) => {
      Ye(l, 1, dl(n()), "svelte-1vgp6n7"), N(i, a()), N(d, p), N(v, x);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : ea(s())
    ]
  ), b(t, o);
};
var t1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), n1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function a1(t, n) {
  Dt(n, !0);
  let a = re(n, "counts", 3, null), r = re(n, "files", 3, null), s = re(n, "filesAt", 3, null), o = re(n, "stale", 3, !1), l = re(n, "busy", 3, !1);
  const i = /* @__PURE__ */ F(() => r() === "loading");
  var c = n1(), u = f(c);
  let d;
  var w = h(f(u), 2), v = f(w);
  zo(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = h(v, 2);
  zo(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = h(u, 2), _ = h(f(x), 2), g = f(_);
  let k;
  var S = f(g);
  zo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = h(S, 2);
  zo(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = h(g, 2), D = f(O), T = h(_, 2);
  let z;
  var C = f(T);
  {
    var L = (G) => {
      var U = fn("This can take half a minute.");
      b(G, U);
    }, E = (G) => {
      var U = fn("Rules changed since this count. Recounting can take half a minute.");
      b(G, U);
    }, B = (G) => {
      var U = fn();
      I(() => N(U, `Saved rules only, counted at ${s() ?? ""}.`)), b(G, U);
    }, W = (G) => {
      var U = fn("Not counted yet.");
      b(G, U);
    };
    K(C, (G) => {
      e(i) ? G(L) : o() ? G(E, 1) : r() ? G(B, 2) : G(W, -1);
    });
  }
  I(() => {
    d = Ye(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ye(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), N(D, e(i) ? "Counting…" : "Recount"), z = Ye(T, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), X("click", O, function(...G) {
    n.onfiles?.apply(this, G);
  }), b(t, c), jt();
}
qt(["click"]);
function zd(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function r1(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function s1(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Od(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Ec = "";
var o1 = /* @__PURE__ */ M('<span class="badge"> </span>'), l1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), i1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), c1 = /* @__PURE__ */ M('<button class="link">Share</button>'), u1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), d1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), f1 = /* @__PURE__ */ M('<span class="n"> </span>'), v1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), h1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), g1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), p1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Cd(t, n) {
  Dt(n, !0);
  let a = re(n, "dimensions", 19, () => []), r = re(n, "filters", 19, () => ({})), s = re(n, "onfilter", 3, () => {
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
  }, i = (O) => {
    const [D, T] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return D !== void 0 && T !== void 0 && D !== T;
  };
  let c = /* @__PURE__ */ V(Ut(Ec)), u = /* @__PURE__ */ V("");
  const d = (O) => r()[O] ?? [], w = /* @__PURE__ */ F(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: D }) => !O && D.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ F(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ F(() => (e(w)?.options ?? []).filter((O) => e(v).every((D) => O.label.toLowerCase().includes(D))));
  function x(O) {
    m(c, Ec = O, !0), m(u, "");
  }
  function _(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), m(u, ""));
  }
  var g = p1(), k = f(g);
  St(k, 23, a, (O) => O.name, (O, D, T, z) => {
    const C = /* @__PURE__ */ F(() => d(e(D).name).length);
    var L = l1();
    let E;
    var B = f(L), W = f(B), G = h(B, 2);
    {
      var U = (oe) => {
        var ce = o1(), $ = f(ce);
        I(() => N($, e(C))), b(oe, ce);
      };
      K(G, (oe) => {
        e(C) && oe(U);
      });
    }
    I(
      (oe) => {
        E = Ye(L, 1, "item kind svelte-19tg5h7", null, E, oe), ge(L, "aria-selected", e(D) === e(w)), ge(L, "data-current", e(D) === e(w)), N(W, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(w),
          starts: i(e(T))
        })
      ]
    ), X("click", L, () => x(e(D).name)), b(O, L);
  });
  var S = h(k, 2);
  {
    var R = (O) => {
      var D = g1(), T = f(D), z = f(T), C = f(z), L = h(z, 2);
      {
        var E = (ee) => {
          var ue = i1();
          X("click", ue, () => location.assign("/people")), b(ee, ue);
        }, B = (ee) => {
          var ue = c1();
          X("click", ue, () => location.assign("/accounts")), b(ee, ue);
        };
        K(L, (ee) => {
          e(w).name === "person" && !gn ? ee(E) : e(w).name === "person" && ls && ee(B, 1);
        });
      }
      var W = h(L, 2);
      {
        var G = (ee) => {
          var ue = u1();
          X("click", ue, () => s()(e(w).name, [])), b(ee, ue);
        }, U = /* @__PURE__ */ F(() => d(e(w).name).length);
        K(W, (ee) => {
          e(U) && ee(G);
        });
      }
      var oe = h(T, 2);
      {
        var ce = (ee) => {
          var ue = d1();
          I(() => ge(ue, "aria-label", `Search ${e(w).title ?? ""}`)), X("keydown", ue, _), gs(ue, () => e(u), (q) => m(u, q)), b(ee, ue);
        };
        K(oe, (ee) => {
          e(w).options.length > o && ee(ce);
        });
      }
      var $ = h(oe, 2);
      St(
        $,
        21,
        () => e(p),
        (ee) => ee.value,
        (ee, ue) => {
          const q = /* @__PURE__ */ F(() => r1(e(w), r(), e(ue).value));
          var Y = v1();
          let ne;
          var Z = f(Y), fe = h(Z, 2), Se = f(fe), ve = h(fe, 2);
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
            ne = Ye(Y, 1, "item", null, ne, { on: e(q) }), ge(Y, "role", e(w).one ? "radio" : "checkbox"), ge(Y, "aria-checked", e(q)), ge(Y, "title", e(ue).label), Ye(Z, 1, dl(e(w).one ? "tickmark" : "box")), N(Se, e(ue).label);
          }), X("click", Y, () => s()(e(w).name, s1(e(w), r(), e(ue).value))), b(ee, Y);
        },
        (ee) => {
          var ue = h1(), q = f(ue);
          I((Y) => N(q, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), b(ee, ue);
        }
      ), I(() => {
        ge(D, "aria-label", e(w).title), N(C, e(w).title), ge($, "role", e(w).one ? "radiogroup" : null), ge($, "aria-label", e(w).one ? e(w).title : null);
      }), b(O, D);
    };
    K(S, (O) => {
      e(w) && O(R);
    });
  }
  b(t, g), jt();
}
qt(["click", "keydown"]);
const Ld = "photolib.mix";
function m1(t, n) {
  return t[n.name] ?? n.start;
}
function w1(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function Nd(t) {
  return Object.keys(t).length > 0;
}
function Tc(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function Ac(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function _1(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function b1() {
  try {
    const t = JSON.parse(localStorage.getItem(Ld) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function y1(t) {
  try {
    localStorage.setItem(Ld, JSON.stringify(t));
  } catch {
  }
  return t;
}
var x1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), k1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), S1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), M1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Id(t, n) {
  Dt(n, !0);
  let a = re(n, "groups", 19, () => []), r = re(n, "mix", 19, () => ({})), s = re(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(Ut({ ...r() }));
  const l = yd((k) => s()(k), 220);
  ch(() => l.now(Xi(e(o))));
  const i = /* @__PURE__ */ F(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    m(o, w1(e(o), k, S), !0), l(Xi(e(o)));
  }
  function u(k) {
    m(o, k, !0), l.now(k);
  }
  var d = M1(), w = f(d), v = h(f(w), 2), p = h(v, 2);
  {
    var x = (k) => {
      var S = x1();
      X("click", S, () => u({})), b(k, S);
    }, _ = /* @__PURE__ */ F(() => Nd(e(o)));
    K(p, (k) => {
      e(_) && k(x);
    });
  }
  var g = h(w, 2);
  St(g, 21, a, (k) => k.title, (k, S) => {
    var R = S1(), O = f(R), D = f(O), T = h(O, 2);
    St(T, 17, () => e(S).sliders, (z) => z.name, (z, C) => {
      const L = /* @__PURE__ */ F(() => m1(e(o), e(C)));
      var E = k1();
      let B;
      var W = f(E), G = f(W), U = h(W, 2);
      let oe;
      var ce = f(U);
      I(
        ($) => {
          ge(E, "title", e(C).about), B = Ye(E, 1, "svelte-1t49skv", null, B, { moved: e(C).name in e(o) }), N(G, e(C).label), oe = Vt(U, "", oe, { "--at": (e(L) + 100) / 200 }), hr(ce, e(L)), ge(ce, "aria-label", e(C).label), ge(ce, "aria-valuetext", $);
        },
        [
          () => e(L) === 0 ? "Not counted" : `${Math.abs(e(L))}% ${e(L) < 0 ? "less" : "more"}`
        ]
      ), X("input", ce, ($) => c(e(C), $.currentTarget.valueAsNumber)), X("dblclick", ce, () => c(e(C), e(C).start)), b(z, E);
    }), I(() => N(D, e(S).title)), b(k, R);
  }), X("click", v, () => u(_1(e(i)))), b(t, d), jt();
}
qt(["click", "input", "dblclick"]);
var E1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function eo(t, n) {
  Dt(n, !0);
  let a = re(n, "left", 3, 0), r = /* @__PURE__ */ V(null);
  wn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = E1();
  let o;
  var l = f(s);
  So(l, () => n.children), Yn(s, (i) => m(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), I(() => {
    ge(s, "aria-label", n.label), o = Vt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    gl?.apply(this, i);
  }), ka(1, s, () => Qo, () => ({ duration: 180 })), ka(2, s, () => Qo, () => ({ duration: 110 })), b(t, s), jt();
}
qt(["keydown"]);
var T1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), A1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), R1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), P1 = /* @__PURE__ */ M("<!> <!>", 1), z1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), O1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Dd(t, n) {
  Dt(n, !0);
  let a = re(n, "offered", 3, null), r = re(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(n, "none", 3, !1), o = re(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => a()?.levels ?? []), i = /* @__PURE__ */ F(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(R) {
    const O = { ...n.stacking, ...R };
    r().photos > 0 ? m(c, O, !0) : o()(O);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var w = O1(), v = f(w), p = h(f(v), 2);
  let x;
  var _ = h(v, 2);
  {
    var g = (R) => {
      var O = P1(), D = Xe(O);
      {
        var T = (L) => {
          var E = A1(), B = h(f(E), 2);
          St(B, 21, () => e(l), (U) => U.value, (U, oe) => {
            var ce = T1();
            let $;
            var ee = f(ce);
            I(() => {
              $ = Ye(ce, 1, "segment", null, $, { on: e(oe).value === e(i) }), ge(ce, "aria-checked", e(oe).value === e(i)), N(ee, e(oe).label);
            }), X("click", ce, () => d(e(oe).value)), b(U, ce);
          });
          var W = h(B, 2), G = f(W);
          I((U) => N(G, U), [
            () => e(l).find((U) => U.value === e(i))?.hint ?? ""
          ]), b(L, E);
        };
        K(D, (L) => {
          e(l).length && L(T);
        });
      }
      var z = h(D, 2);
      {
        var C = (L) => {
          var E = R1();
          b(L, E);
        };
        K(z, (L) => {
          s() && L(C);
        });
      }
      b(R, O);
    };
    K(_, (R) => {
      n.stacking.on && R(g);
    });
  }
  var k = h(_, 2);
  {
    var S = (R) => {
      var O = z1(), D = f(O), T = f(D), z = h(D, 2), C = f(z), L = h(C, 2);
      I(
        (E) => N(T, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", C, () => m(c, null)), X("click", L, () => {
        const E = e(c);
        m(c, null), o()(E);
      }), b(R, O);
    };
    K(k, (R) => {
      e(c) && R(S);
    });
  }
  I(() => {
    ge(v, "aria-checked", n.stacking.on), x = Ye(p, 1, "switch", null, x, { on: n.stacking.on });
  }), X("click", v, () => u({ on: !n.stacking.on })), b(t, w), jt();
}
qt(["click"]);
var C1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), L1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), N1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function jd(t, n) {
  Dt(n, !0);
  let a = re(n, "disabled", 3, !1);
  var r = N1(), s = h(f(r), 2);
  St(s, 17, () => n.people, (o) => o.id, (o, l) => {
    var i = L1(), c = f(i);
    {
      var u = (x) => {
        var _ = C1();
        I(() => ge(_, "src", `/f/${e(l).face ?? ""}`)), b(x, _);
      };
      K(c, (x) => {
        e(l).face && x(u);
      });
    }
    var d = h(c, 2), w = f(d), v = h(d, 2), p = f(v);
    I(
      (x) => {
        i.disabled = a(), N(w, `Not ${e(l).name ?? ""}`), N(p, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), X("click", i, () => n.onnot(e(l))), b(o, i);
  }), b(t, r), jt();
}
qt(["click"]);
var I1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function D1(t, n) {
  Dt(n, !0);
  let a = re(n, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ V(null);
  const o = /* @__PURE__ */ F(() => Math.max(8, Math.min(n.x - r / 2, document.documentElement.clientWidth - r - 8)));
  wn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = I1();
  let i;
  var c = f(l);
  jd(c, {
    get people() {
      return n.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return n.onnot;
    }
  }), Yn(l, (u) => m(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), I(() => i = Vt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...u) {
    gl?.apply(this, u);
  }), ka(1, l, () => js, () => ({ duration: 160 })), ka(2, l, () => js, () => ({ duration: 100 })), b(t, l), jt();
}
qt(["keydown"]);
const On = 4, Us = 220, Fd = 380, el = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Rc = 384, j1 = 0.9;
function F1(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= Rc ? !1 : Math.max(n, a) * r >= Rc * j1;
}
const B1 = 3;
function Bd(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (el[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function pl(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const ji = 28, ii = 34, H1 = 24, tl = 28, Hd = 14, Pc = 6, q1 = 2, W1 = 0.375, U1 = 0.95, Y1 = 2e-3, K1 = 0.01, G1 = 0.12, X1 = 960, V1 = 0.02, J1 = 800, Z1 = 640, Q1 = 1.5, $1 = 3, em = [1, 0.9, 0.8, 0.7], qd = 76, zc = 48, Wn = (t) => t.t ?? 0;
function ci(t, n, a) {
  return n === 0 || Wn(t[n]) !== Wn(t[n - 1]) ? !0 : Dr(t, n, a) !== Dr(t, n - 1, a);
}
const Fi = 8;
function Dr(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + Fi && s < t.length && Wn(t[s]) === Wn(t[n]); s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Oc = 2 ** 20;
function tm(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = n > 0 && n < t.length && Wn(t[n]) !== Wn(t[n - 1]);
  let d = s && n > 0 && !u ? Dr(t, n - 1, s) : void 0;
  for (let v = n; v < t.length; v++) {
    const p = Math.round(pl(t[v]) * Oc) / Oc, x = s ? Dr(t, v, s) : d;
    l[v - n + 1] = l[v - n] + p, i[v - n + 1] = i[v - n] + p * Bd(r, t[v]), c[v - n + 1] = c[v - n] + (x === d ? 0 : 1), d = x;
  }
  const w = (v, p) => c[p - n] - c[v - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, p) => l[p - n] - l[v - n],
    /** How many days start from `a` up to `b`. */
    started: w,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => w(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, p) {
      const x = w(v + 1, p), _ = o ? (tl + On) * w(v, p) + Hd * x : (ji - On) * x;
      return (a - On * (p - v - 1) - _ + i[p - n] - i[v - n]) / (l[p - n] - l[v - n]);
    }
  };
}
function nm(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let _ = t, g; _ < n; _ = g) {
    for (g = _ + 1; g < n && !l(g); ) g++;
    (s || !l(_) || o(_, g) < a * U1) && u.fill(1, _ - t, g - t);
  }
  const d = (_) => _ === t || _ === n || l(_) || u[_ - t] === 1, w = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  w[0] = 0;
  for (let _ = t + 1; _ <= n; _++) {
    if (!d(_)) continue;
    const g = _ === n ? r : l(_), k = u[_ - 1 - t];
    for (let S = _ - 1; S >= t && !(u[S - t] !== k || k && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const R = o(S, _);
      let O = Math.log(R / a) ** 2;
      if (R < a && O >= w[_ - t]) break;
      let D = 0;
      if (R > a) {
        const z = Y1 + (g ? K1 : G1) * (1 - a / R);
        _ === n && !r ? O = 0 : !s && z < O && ([O, D] = [z, 1]);
      }
      s && !l(S) && i(S + 1, _) && (O += V1);
      const T = w[S - t] + O;
      T < w[_ - t] && (w[_ - t] = T, v[_ - t] = S, p[_ - t] = D);
    }
  }
  const x = [];
  for (let _ = n; _ > t; _ = x[0].from) {
    const g = v[_ - t];
    x.unshift({ from: g, to: _, height: o(g, _), short: p[_ - t] === 1 });
  }
  return x;
}
function am(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - Fi, d = tm(t, n, a, o, l, i), w = a <= Z1 && c >= Fd, v = w ? a * Q1 : c / (1 + W1 * c / a), p = w ? a * $1 : J1, x = a <= X1;
  let _ = n, g = n;
  for (; _ < u; ) {
    for (; g < u && d.wide(_, g) * v < a * Pc; ) g++;
    const k = d.wide(_, g) * v < a * Pc;
    if (k && !r) break;
    const S = nm(_, g, v, k, x, d);
    k || (S.length = Math.max(1, S.length - q1));
    for (const R of S) {
      const O = R.short || R.height > p;
      s(R.from, R.to, Math.round(O ? v : R.height), O), _ = R.to;
    }
  }
  return _;
}
function qo(t, n, a, r, s, o, l = null, i = !1, c = Us) {
  for (; ; ) {
    const u = a < n.length ? Wn(n[a]) : 0;
    let d = a;
    for (; d < n.length && Wn(n[d]) === u; ) d++;
    const w = d < n.length, v = w ? n.slice(0, d) : n;
    if (a = rm(t, v, a, r, w || s, o, l, i, c * em[u]), !w) return a;
  }
}
function rm(t, n, a, r, s, o, l, i, c) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return am(n, a, r, s, (v, p, x, _ = !1) => {
    const g = [];
    for (let O = v; l && O < p; O++) {
      if (!ci(n, O, l)) continue;
      const D = Dr(n, O, l), z = O === 0 || Wn(n[O]) !== Wn(n[O - 1]) ? void 0 : Dr(n, O - 1, l);
      g.push({ at: O, day: D, month: z === void 0 || D?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const k = Wn(n[v]), S = k > 0 && (v === 0 || Wn(n[v - 1]) !== k), R = (g.length && !i ? ii + (v > 0 && !S ? H1 : 0) : 0) + (S ? qd : 0);
    t.push({ top: d + R, height: x, from: v, to: p, lead: R, loose: _, days: g, beside: i, part: S ? k : 0 }), d += R + x + On;
  }, o, l, i, c);
}
function wr(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += tl + On + (l > t.from ? Hd : 0) : l > t.from && (o += ji - On));
    const i = Bd(r, n[l]), c = Math.round(pl(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
  }
  return s;
}
function Rl(t, n, a, r) {
  const s = sm(t, n, a, r);
  if (!t.part) return s;
  const o = t.top - t.lead + qd - zc;
  return [{ at: t.from, part: t.part, x: 0, w: a, top: o, height: zc }, ...s];
}
function sm(t, n, a, r) {
  if (!t.days.length) return [];
  const s = wr(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - On - tl;
    return { ...o, beside: !0, leads: l === 0, x: i, w: tl, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - ji / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - ii, height: ii };
  });
}
function om(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function oo(t, n) {
  return el[t] ? om(n, el[t].steps.length) : [];
}
function Bi(t, n, a, r) {
  const { steps: s, lean: o } = el[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, w = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: w(i), open: w(i + B1 * (u + 1) / n) };
  });
}
function Pl(t, n, a, r, s) {
  const o = Gn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of wr(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Gn(t, n, a) {
  if (!t.length) return null;
  let r = 0, s = t.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    t[l].top + t[l].height < n ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = t.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    t[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Bs = [95, 125, 165, Us, 290, Fd], Hi = Bs.flatMap((t, n) => n ? [Math.round(Math.sqrt(Bs[n - 1] * t)), t] : [t]);
function zs(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return Hi.reduce((a, r) => n(r) < n(a) ? r : a);
}
const mo = Bs[0], qi = Bs[Bs.length - 1], Wd = "photos.zoom";
function uo(t, n, a = Bs) {
  const r = zs(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Ud(t) {
  return 100 * Math.log(t / mo) / Math.log(qi / mo);
}
function Yd(t) {
  return Math.round(mo * (qi / mo) ** (t / 100));
}
function lm() {
  const t = Number(localStorage.getItem(Wd));
  return t >= mo && t <= qi ? t : Us;
}
function im(t) {
  return localStorage.setItem(Wd, String(t)), t;
}
var cm = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), um = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Cc(t, n) {
  Dt(n, !0);
  const a = (w, v = $t, p = $t, x = $t, _ = $t, g = $t, k = $t, S = $t, R = $t) => {
    const O = /* @__PURE__ */ F(() => uo(n.size, v()));
    var D = cm(), T = f(D), z = f(T);
    I(() => {
      ge(D, "title", x()), ge(D, "aria-label", p()), ge(D, "aria-disabled", e(O) === null), ge(z, "x", _()), ge(z, "y", g()), ge(z, "width", k()), ge(z, "height", S()), ge(z, "rx", R());
    }), X("click", D, () => e(O) !== null && n.onzoom(e(O))), b(w, D);
  }, r = /* @__PURE__ */ F(() => Ud(n.size));
  function s(w) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[w.key];
    if (!v) return;
    w.preventDefault();
    const p = uo(n.size, v, Hi);
    p !== null && n.onzoom(p);
  }
  var o = um(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let c;
  var u = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (w) => {
      c = Vt(i, "", c, { "--at": e(r) / 100 }), ge(u, "aria-valuetext", `${w ?? ""} pixels tall`), hr(u, e(r));
    },
    [() => zs(n.size)]
  ), X("keydown", u, s), X("input", u, (w) => n.onzoom(Yd(w.currentTarget.valueAsNumber))), b(t, o), jt();
}
qt(["click", "keydown", "input"]);
var dm = /* @__PURE__ */ M('<span class="badge"> </span>'), fm = /* @__PURE__ */ M("Filters<!>", 1), vm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), hm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), gm = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), pm = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), mm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), wm = /* @__PURE__ */ M("<div><!> <!></div>"), _m = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), bm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ym = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), xm = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), km = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Sm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Mm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Em = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Tm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Am = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rm = /* @__PURE__ */ M("<button>Stack these</button>"), Pm = /* @__PURE__ */ M('<button class="menu go"> </button>'), zm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), Om = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Cm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Lm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Nm = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Im = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Dm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function jm(t, n) {
  Dt(n, !0);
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
        var bt = fm(), Bt = h(Xe(bt));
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
  let r = re(n, "facets", 3, null), s = re(n, "filters", 19, () => ({})), o = re(n, "sort", 3, "newest"), l = re(n, "dates", 3, null), i = re(n, "stacking", 19, () => ({ on: !1, level: null })), c = re(n, "total", 3, null), u = re(n, "tiles", 3, null), d = re(n, "stacked", 3, null), w = re(n, "loading", 3, !1), v = re(n, "day", 3, null), p = re(n, "selecting", 3, !1), x = re(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = re(n, "onfilter", 3, () => {
  }), g = re(n, "onsort", 3, () => {
  }), k = re(n, "mixes", 3, null), S = re(n, "mix", 19, () => ({})), R = re(n, "onmix", 3, () => {
  }), O = re(n, "ondates", 3, () => {
  }), D = re(n, "onstack", 3, () => {
  }), T = re(n, "onzoom", 3, () => {
  }), z = re(n, "onclear", 3, () => {
  }), C = re(n, "onday", 3, () => {
  }), L = re(n, "onleaveday", 3, () => {
  }), E = re(n, "onselecting", 3, () => {
  }), B = re(n, "oncopy", 3, () => {
  }), W = re(n, "ondeselect", 3, () => {
  }), G = re(n, "onstackthese", 3, null), U = re(n, "ontakeout", 3, null), oe = re(n, "seeingOut", 3, !1), ce = re(n, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(n, "onnot", 3, () => {
  }), ee = re(n, "fixing", 3, !1), ue = re(n, "ontriage", 3, () => {
  }), q = re(n, "onsignout", 3, null), Y = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ne = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(0), fe = /* @__PURE__ */ V(null);
  const Se = /* @__PURE__ */ F(() => u() ?? c()), ve = /* @__PURE__ */ F(() => i().on ? d() ?? 0 : 0), he = /* @__PURE__ */ F(() => zd(r(), s())), ye = /* @__PURE__ */ F(() => r()?.sorts ?? []), We = /* @__PURE__ */ F(() => e(ye).find((Ne) => Ne.value === o())?.label ?? o()), Q = /* @__PURE__ */ F(() => Object.values(s()).reduce((Ne, gt) => Ne + gt.length, 0)), _e = /* @__PURE__ */ F(() => Od(e(he), s()));
  function ie(Ne) {
    _()(Ne.dimension, s()[Ne.dimension].filter((gt) => gt !== Ne.value));
  }
  let me = /* @__PURE__ */ V(!1);
  const Ve = /* @__PURE__ */ F(() => e(Y) === "filters" ? e(me) : e(_e).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ke = /* @__PURE__ */ F(() => Math.min($e[e(Y)] ?? 0, e(Z))), Ce = /* @__PURE__ */ F(() => Math.max(0, Math.min((e(fe)?.offsetLeft ?? 0) - 13, e(Z) - e(Ke))));
  function Qe(Ne, gt) {
    m(fe, gt.currentTarget, !0), m(me, e(_e).length > 0), m(Y, e(Y) === Ne ? "" : Ne, !0);
  }
  function Ee() {
    m(Y, ""), e(fe)?.focus({ preventScroll: !0 });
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
    m(ot, gt + Nt / 2), Qe("who", Ne);
  }
  function Ie(Ne) {
    m(Y, ""), $()(Ne);
  }
  function Ze(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && m(Y, "");
  }
  function pe(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && m(Y, "");
  }
  zt(() => {
    v()?.day, m(Y, "");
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
  var Rt = f(at), le = f(Rt), te = f(le), Ae = h(le, 2), De = f(Ae), ct = h(Ae, 2);
  {
    var xt = (Ne) => {
      var gt = hm(), Nt = h(Xe(gt), 2), Pt = f(Nt), kt = h(Nt, 2), ke = f(kt);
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
  var He = h(je, 2), Le = f(He);
  let ut;
  var mt = f(Le);
  {
    var Mt = (Ne) => {
      var gt = gm(), Nt = Xe(gt), Pt = f(Nt), kt = h(Nt, 2), ke = f(kt), Oe = h(ke, 2), Ge = f(Oe), Pe = h(Oe, 2), rt = h(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var tt = h(it, 2);
      Cc(tt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return T();
        }
      });
      var bt = h(tt, 2);
      ei(bt, {}), I(
        (Bt, Ft, ht) => {
          ge(ke, "title", Bt), ke.disabled = !v().previous, N(Ge, Ft), ge(Pe, "title", ht), Pe.disabled = !v().next;
        },
        [
          () => v().previous ? mr(v().previous) : "No earlier photos",
          () => mr(v().day),
          () => v().next ? mr(v().next) : "No later photos"
        ]
      ), X("click", Pt, () => L()()), X("click", ke, () => C()(v().previous)), X("click", Pe, () => C()(v().next)), b(Ne, gt);
    }, vt = (Ne) => {
      var gt = _m(), Nt = Xe(gt), Pt = f(Nt);
      a(Pt, () => "sort");
      var kt = h(Pt, 2);
      {
        var ke = (Ht) => {
          {
            let Wt = /* @__PURE__ */ F(() => Nd(S()));
            a(Ht, () => "mix", () => e(Wt));
          }
        };
        K(kt, (Ht) => {
          k() && Ht(ke);
        });
      }
      var Oe = h(kt, 2);
      a(Oe, () => "filters", () => e(Q) > 0);
      var Ge = h(Oe, 2);
      a(Ge, () => "stacks", () => !i().on);
      var Pe = h(Ge, 2);
      let rt;
      var it = h(Pe, 2);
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
          var Jn = h(_n, 2);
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
      var bt = h(Nt, 2), Bt = f(bt);
      Cc(Bt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ft = h(Bt, 2);
      ei(Ft, {});
      var ht = h(Ft, 2);
      let At;
      I(() => {
        rt = Ye(Pe, 1, "menu svelte-zne36e", null, rt, { on: p() }), ge(Pe, "aria-checked", p()), At = Ye(ht, 1, "menu round svelte-zne36e", null, At, { open: e(Y) === "more" }), ge(ht, "aria-expanded", e(Y) === "more");
      }), X("click", Pe, () => E()(!p())), X("click", ht, (Ht) => Qe("more", Ht)), b(Ne, gt);
    };
    K(mt, (Ne) => {
      v() ? Ne(Mt) : Ne(vt, -1);
    });
  }
  Rn(Le, (Ne) => Pn?.(Ne));
  var J = h(Le, 2);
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
          var ke = h(kt, 2);
          {
            var Oe = (Ge) => {
              var Pe = xm(), rt = h(f(Pe), 2);
              St(rt, 21, () => Ci, (it) => it.value, (it, tt) => {
                var bt = ym();
                let Bt;
                var Ft = f(bt);
                I(() => {
                  Bt = Ye(bt, 1, "segment", null, Bt, { on: e(tt).value === l() }), ge(bt, "aria-checked", e(tt).value === l()), N(Ft, e(tt).label);
                }), X("click", bt, () => O()(e(tt).value)), b(it, bt);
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
              return k();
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
            let Pt = /* @__PURE__ */ F(() => r()?.stacking), kt = /* @__PURE__ */ F(() => !w() && c() !== null && c() === u());
            Dd(gt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return x();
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
                  var Bt = Sm(), Ft = Xe(Bt), ht = h(Ft, 2);
                  X("click", Ft, () => location.assign("/people")), X("click", ht, () => location.assign("/accounts")), b(bt, Bt);
                };
                K(rt, (bt) => {
                  ls && bt(it);
                });
              }
              var tt = h(rt, 2);
              X("click", tt, () => q()()), b(Ge, Pe);
            }, Oe = (Ge) => {
              var Pe = Em(), rt = Xe(Pe), it = h(rt, 2), tt = h(it, 2), bt = h(tt, 2);
              X("click", rt, () => location.assign("/add")), X("click", it, () => location.assign("/people")), X("click", tt, () => ue()()), X("click", bt, () => location.assign("/out")), b(Ge, Pe);
            };
            K(kt, (Ge) => {
              q() ? Ge(ke) : Ge(Oe, -1);
            });
          }
          b(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    K(J, (Ne) => {
      e(Y) === "sort" ? Ne(xe) : e(Y) === "mix" && k() ? Ne(Be, 1) : e(Y) === "filters" ? Ne(et, 2) : e(Y) === "stacks" ? Ne(wt, 3) : e(Y) === "more" && Ne(_t, 4);
    });
  }
  Yn(Te, (Ne) => m(ne, Ne), () => e(ne));
  var lt = h(Te, 2);
  {
    var Tt = (Ne) => {
      var gt = Im(), Nt = Xe(gt), Pt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = Lm(), it = Xe(rt), tt = f(it), bt = f(tt), Bt = h(tt, 2), Ft = f(Bt), ht = h(Bt, 2);
          {
            var At = (un) => {
              var en = Am(), tn = h(Xe(en), 2), ta = f(tn), na = h(tn, 2), bn = f(na);
              I(
                (ca) => {
                  N(ta, ca), N(bn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(x().stacks)]
              ), b(un, en);
            };
            K(ht, (un) => {
              x().stacks && un(At);
            });
          }
          var Ht = h(it, 2);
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
          var kn = h(Ht, 2);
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
          var Jn = h(kn, 2);
          {
            var In = (un) => {
              const en = /* @__PURE__ */ F(() => {
                const { name: Kn, photos: Fe } = ce().one;
                return { name: Kn, photos: Fe };
              });
              var tn = Om();
              let ta;
              var na = f(tn), bn = f(na), ca = h(na, 2);
              {
                var ar = (Kn) => {
                  var Fe = zm(), ma = f(Fe);
                  I((jr) => N(ma, `in ${jr ?? ""}`), [() => ft(e(en).photos)]), b(Kn, Fe);
                };
                K(ca, (Kn) => {
                  e(en).photos < x().photos && Kn(ar);
                });
              }
              I(() => {
                ta = Ye(tn, 1, "menu not svelte-zne36e", null, ta, { go: ce().theirs }), tn.disabled = ee(), ge(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), N(bn, `Not ${e(en).name ?? ""}`);
              }), X("click", tn, () => Ie(ce().one)), b(un, tn);
            };
            K(Jn, (un) => {
              ce().one && un(In);
            });
          }
          var Jt = h(Jn, 2);
          {
            var Zt = (un) => {
              var en = Cm();
              let tn;
              var ta = f(en);
              {
                var na = (bn) => {
                  var ca = fn("Wrong person");
                  b(bn, ca);
                };
                K(ta, (bn) => {
                  ce().one || bn(na);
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
          var Sn = h(Jt, 2), Wa = h(Sn, 2);
          I(
            (un) => {
              N(bt, un), N(Ft, x().photos === 1 ? "photo" : "photos");
            },
            [() => ft(x().photos)]
          ), X("click", Sn, () => B()()), X("click", Wa, () => W()()), b(Pe, rt);
        }, ke = (Pe) => {
          var rt = Nm(), it = h(Xe(rt), 2);
          X("click", it, () => E()(!1)), b(Pe, rt);
        };
        K(Pt, (Pe) => {
          x().photos ? Pe(kt) : Pe(ke, -1);
        });
      }
      Rn(Nt, (Pe) => Pn?.(Pe));
      var Oe = h(Nt, 2);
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
      p() && !v() && Ne(Tt);
    });
  }
  I(
    (Ne) => {
      pt = Ye(at, 1, "glass lifts tally svelte-zne36e", null, pt, { paired: i().on, loading: w() }), ge(at, "aria-busy", w()), N(te, Ne), N(De, e(Se) === 1 ? "photo" : "photos"), ut = Ye(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(Se) === null ? "…" : ft(e(Se))]
  ), Ir(He, "clientWidth", (Ne) => m(Z, Ne)), b(t, be), jt();
}
qt(["click"]);
function Fm(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function Bm(t, { delay: n = 0, duration: a = 400, easing: r = Fm, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), w = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * w}px;padding-${u[1]}: ${k * v}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * _}px;border-${u[1]}-width: ${k * g}px;min-${i}: 0`
  };
}
var Hm = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function is(t, n) {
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
  I(() => ge(s, "d", a[n.name])), b(t, r);
}
var qm = /* @__PURE__ */ M('<span class="n"> </span>'), Wm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Um = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Ym = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Km = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos are encrypted, and open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function Gm(t, n) {
  Dt(n, !0), wn(() => n.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [fl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ F(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(n.keeping.offers ?? []).map((v) => {
      const [p, x] = a[v.edge] ?? [`Up to ${v.edge} pixels`, "To zoom in further"];
      return { ...v, name: p, hint: x };
    })
  ]), s = /* @__PURE__ */ F(() => n.keeping.total ? Math.min(1, n.keeping.done / n.keeping.total) : 0), o = /* @__PURE__ */ F(() => `${ea(n.keeping.done)} of ${ea(n.keeping.total)}`), l = /* @__PURE__ */ F(() => n.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ F(() => ({
    working: n.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${n.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${n.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: n.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[n.keeping.state] ?? "");
  var c = Km(), u = f(c);
  St(u, 21, () => e(r), (v) => v.edge, (v, p) => {
    var x = Wm();
    let _;
    var g = f(x), k = f(g), S = h(k), R = f(S), O = h(g, 2);
    {
      var D = (T) => {
        var z = qm(), C = f(z);
        I((L) => N(C, L), [() => ea(e(p).bytes)]), b(T, z);
      };
      K(O, (T) => {
        e(p).bytes && T(D);
      });
    }
    I(() => {
      _ = Ye(x, 1, "item svelte-1rx2grp", null, _, { on: e(p).edge === n.keeping.level }), ge(x, "aria-checked", e(p).edge === n.keeping.level), N(k, e(p).name), N(R, e(p).hint);
    }), X("click", x, () => e(p).edge !== n.keeping.level && n.onkeep(e(p).edge)), b(v, x);
  });
  var d = h(u, 2);
  {
    var w = (v) => {
      var p = Ym(), x = f(p);
      {
        var _ = (S) => {
          var R = Um(), O = f(R);
          let D;
          I(() => D = Vt(O, "", D, { width: `${e(s) * 100}%` })), b(S, R);
        };
        K(x, (S) => {
          n.keeping.state !== "kept" && n.keeping.state !== "full" && S(_);
        });
      }
      var g = h(x, 2), k = f(g);
      I(() => N(k, e(i))), b(v, p);
    };
    K(d, (v) => {
      n.keeping.level && e(i) && v(w);
    });
  }
  b(t, c), jt();
}
qt(["click"]);
var Xm = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Jr(t, n) {
  Dt(n, !0);
  let a = re(n, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  wn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (w) => {
        const v = (1 - w) ** 3;
        return `opacity: ${Math.min(1, w * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Xm();
  let l;
  var i = f(o);
  So(i, () => n.children), Yn(o, (c) => m(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), I(() => {
    l = Ye(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ge(o, "aria-label", n.label);
  }), X("keydown", o, function(...c) {
    gl?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), b(t, o), jt();
}
qt(["keydown"]);
var Vm = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Jm(t, n) {
  Dt(n, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ F(() => Ud(n.size) / 100);
  function s(_) {
    const g = uo(n.size, _);
    g !== null && n.onzoom(g);
  }
  function o(_) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    g && (_.preventDefault(), _.stopPropagation(), s(g));
  }
  var l = Vm();
  let i, c;
  var u = f(l), d = f(u);
  is(d, { name: "smaller" });
  var w = h(u, 2), v = h(f(w), 4), p = h(w, 2), x = f(p);
  is(x, { name: "larger" }), I(
    (_, g) => {
      i = Ye(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Vt(l, "", c, { "--at": e(r) }), u.disabled = _, ge(v, "aria-valuetext", `${n.size ?? ""} pixels tall`), hr(v, e(r) * 100), p.disabled = g;
    },
    [
      () => uo(n.size, -1) === null,
      () => uo(n.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", v, (_) => n.onzoom(Yd(_.currentTarget.valueAsNumber))), X("keydown", v, o), X("pointerdown", v, () => m(a, !0)), X("pointerup", v, () => m(a, !1)), Ot("pointercancel", v, () => m(a, !1)), X("change", v, () => m(a, !1)), X("click", p, () => s(1)), b(t, l), jt();
}
qt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const bs = (t, n = $t, a = $t, r = $t, s) => {
  let o = /* @__PURE__ */ _o(() => pi(s?.(), !1));
  var l = $m(), i = f(l);
  is(i, {
    get name() {
      return n();
    }
  }), I(() => {
    ge(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), b(t, l);
}, Lc = (t, n = $t, a = $t, r = $t, s = $t) => {
  var o = n0();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = t0();
    let u;
    var d = f(c);
    I(() => {
      u = Ye(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ge(c, "aria-checked", e(i).value === r()), N(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), b(l, c);
  }), I(() => ge(o, "aria-label", n())), b(t, o);
};
var Zm = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), Qm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), $m = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), e0 = /* @__PURE__ */ M("<!> <!> <!>", 1), t0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), n0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), a0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), r0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), s0 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), o0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), l0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), i0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), c0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), u0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), d0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), f0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), v0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), h0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), g0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), p0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), m0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), w0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), _0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), b0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), y0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), x0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), k0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), S0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), M0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), E0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), T0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function A0(t, n) {
  Dt(n, !0);
  const a = (ke, Oe = $t, Ge = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ _o(() => pi(rt?.(), 0));
    var tt = Qm();
    let bt;
    var Bt = f(tt);
    is(Bt, {
      get name() {
        return Ge();
      }
    });
    var Ft = h(Bt, 2);
    {
      var ht = (At) => {
        var Ht = Zm(), Wt = f(Ht);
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
    var Oe = e0(), Ge = Xe(Oe);
    a(Ge, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = h(Ge, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = h(Pe, 2);
    bs(rt, () => e(ye) === "dark" ? "sun" : "moon", () => e(ye) === "dark" ? "White background" : "Black background", () => () => m(ye, Ri(e(ye) === "dark" ? "light" : "dark"), !0)), b(ke, Oe);
  };
  let s = re(n, "facets", 3, null), o = re(n, "filters", 19, () => ({})), l = re(n, "sort", 3, "newest"), i = re(n, "dates", 3, null), c = re(n, "stacking", 19, () => ({ on: !1, level: null })), u = re(n, "total", 3, null), d = re(n, "tiles", 3, null), w = re(n, "stacked", 3, null), v = re(n, "loading", 3, !1), p = re(n, "day", 3, null), x = re(n, "selecting", 3, !1), _ = re(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = re(n, "onfilter", 3, () => {
  }), k = re(n, "onsort", 3, () => {
  }), S = re(n, "mixes", 3, null), R = re(n, "mix", 19, () => ({})), O = re(n, "onmix", 3, () => {
  }), D = re(n, "ondates", 3, () => {
  }), T = re(n, "onstack", 3, () => {
  }), z = re(n, "onzoom", 3, () => {
  }), C = re(n, "onclear", 3, () => {
  }), L = re(n, "onday", 3, () => {
  }), E = re(n, "onleaveday", 3, () => {
  }), B = re(n, "onselecting", 3, () => {
  }), W = re(n, "oncopy", 3, () => {
  }), G = re(n, "onstackthese", 3, null), U = re(n, "ontakeout", 3, null), oe = re(n, "seeingOut", 3, !1), ce = re(n, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(n, "onnot", 3, () => {
  }), ee = re(n, "fixing", 3, !1), ue = re(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), q = re(
    n,
    "onpeople",
    3,
    null
    // the same
  ), Y = re(
    n,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ne = re(n, "onkeep", 3, () => {
  }), Z = re(n, "onlookkeep", 3, () => {
  }), fe = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), Se = /* @__PURE__ */ V(0), ve = null, he = /* @__PURE__ */ V(null), ye = /* @__PURE__ */ V(Ut(Ai())), We = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const Q = /* @__PURE__ */ F(() => d() ?? u()), _e = /* @__PURE__ */ F(() => c().on ? w() ?? 0 : 0), ie = /* @__PURE__ */ F(() => zd(s(), o())), me = /* @__PURE__ */ F(() => Od(e(ie), o())), Ve = /* @__PURE__ */ F(() => x() && !p()), $e = (ke, Oe) => `${ft(ke)} ${ke === 1 ? Oe : Oe + "s"}`, Ke = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ F(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ F(() => e(Ce).flatMap((ke, Oe) => Oe % 2 ? [] : [
    {
      name: Ke[ke.value] ?? ke.label,
      ways: e(Ce).slice(Oe, Oe + 2)
    }
  ])), Ee = /* @__PURE__ */ F(() => e(Qe).find(({ ways: ke }) => ke.some((Oe) => Oe.value === l()))), Je = /* @__PURE__ */ F(() => e(Ce).find((ke) => ke.value === l())?.label ?? "");
  function ot(ke) {
    g()(ke.dimension, o()[ke.dimension].filter((Oe) => Oe !== ke.value));
  }
  function yt(ke, Oe) {
    ve = Oe.currentTarget;
    const { left: Ge, width: Pe } = ve.getBoundingClientRect();
    m(Se, Ge + Pe / 2), m(fe, e(fe) === ke ? "" : ke, !0);
  }
  zt(() => e(fe) ? po(() => m(fe, "")) : void 0), zt(() => e(Ve) && !e(fe) ? po(() => B()(!1)) : void 0);
  function Ie(ke) {
    ke.key !== "Escape" || !e(fe) || (m(fe, ""), ve?.focus({ preventScroll: !0 }));
  }
  function Ze() {
    e(We) && ue()(), m(We, !e(We));
  }
  zt(() => {
    if (!e(We)) return;
    const ke = setTimeout(() => m(We, !1), 5e3);
    return () => clearTimeout(ke);
  });
  function pe(ke) {
    ke.target.closest(".out") || m(We, !1), !(!e(fe) || ke.target.closest(".popover, .pill, .corner")) && (ke.preventDefault(), ke.stopPropagation(), m(fe, ""));
  }
  zt(() => {
    p()?.day, e(Ve), m(fe, "");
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
  var Te = T0();
  Ot("keydown", mn, Ie), Ot("click", mn, pe, !0);
  var je = Xe(Te);
  let at;
  var pt = f(je);
  let Rt;
  var le = f(pt), te = h(pt, 2), Ae = f(te), De = h(te, 2);
  {
    var ct = (ke) => {
      var Oe = a0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "person" }), I(() => Ge = Ye(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(We), beside: Y() })), X("click", Oe, () => q()()), b(ke, Oe);
    };
    K(De, (ke) => {
      q() && !p() && ke(ct);
    });
  }
  var xt = h(De, 2);
  {
    var He = (ke) => {
      var Oe = r0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "keep" }), I(() => {
        Ge = Ye(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(We) }), ge(Oe, "aria-expanded", e(fe) === "keep");
      }), X("click", Oe, (rt) => yt("keep", rt)), b(ke, Oe);
    };
    K(xt, (ke) => {
      Y() && !p() && ke(He);
    });
  }
  var Le = h(xt, 2);
  {
    var ut = (ke) => {
      var Oe = s0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "out" }), I(() => {
        Ge = Ye(Oe, 1, "out svelte-cmxzsd", null, Ge, { open: e(We) }), ge(Oe, "aria-expanded", e(We));
      }), X("click", Oe, Ze), b(ke, Oe);
    };
    K(Le, (ke) => {
      ue() && !p() && ke(ut);
    });
  }
  var mt = h(Le, 2);
  {
    var Mt = (ke) => {
      var Oe = l0();
      St(Oe, 21, () => e(me), (Ge) => Ge.dimension + " " + Ge.value, (Ge, Pe) => {
        var rt = o0(), it = f(rt), tt = f(it);
        I(() => {
          ge(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), N(tt, e(Pe).label);
        }), X("click", rt, () => ot(e(Pe))), b(Ge, rt);
      }), b(ke, Oe);
    };
    K(mt, (ke) => {
      e(me).length && !p() && ke(Mt);
    });
  }
  Yn(je, (ke) => m(he, ke), () => e(he));
  var vt = h(je, 2);
  let J;
  var xe = f(vt);
  {
    var Be = (ke) => {
      var Oe = h0(), Ge = Xe(Oe);
      bs(Ge, () => "close", () => "Stop selecting", () => () => B()(!1));
      var Pe = h(Ge, 2), rt = f(Pe);
      {
        var it = (Ft) => {
          var ht = c0(), At = Xe(ht), Ht = f(At), Wt = h(At, 2);
          {
            var kn = (_n) => {
              var Jn = i0(), In = f(Jn);
              I((Jt) => N(In, Jt), [() => $e(_().stacks, "stack")]), b(_n, Jn);
            };
            K(Wt, (_n) => {
              _().stacks && _n(kn);
            });
          }
          I((_n) => N(Ht, _n), [() => $e(_().photos, "photo")]), b(Ft, ht);
        }, tt = (Ft) => {
          var ht = u0();
          b(Ft, ht);
        };
        K(rt, (Ft) => {
          _().photos ? Ft(it) : Ft(tt, -1);
        });
      }
      var bt = h(Pe, 2);
      {
        var Bt = (Ft) => {
          var ht = v0(), At = Xe(ht);
          {
            var Ht = (Jt) => {
              a(Jt, () => "who", () => "person", () => "Who is not in these photos");
            };
            K(At, (Jt) => {
              ce().all.length && Jt(Ht);
            });
          }
          var Wt = h(At, 2), kn = h(Wt, 2);
          {
            var _n = (Jt) => {
              var Zt = d0();
              I(() => Zt.disabled = ee()), X("click", Zt, () => G()()), b(Jt, Zt);
            };
            K(kn, (Jt) => {
              G() && Jt(_n);
            });
          }
          var Jn = h(kn, 2);
          {
            var In = (Jt) => {
              var Zt = f0(), Sn = f(Zt);
              I(() => {
                Zt.disabled = ee(), N(Sn, oe() ? "Put back" : "Take out");
              }), X("click", Zt, () => U()()), b(Jt, Zt);
            };
            K(Jn, (Jt) => {
              U() && Jt(In);
            });
          }
          X("click", Wt, () => W()()), b(Ft, ht);
        };
        K(bt, (Ft) => {
          _().photos && Ft(Bt);
        });
      }
      b(ke, Oe);
    }, et = (ke) => {
      var Oe = g0(), Ge = Xe(Oe);
      bs(Ge, () => "close", () => "Back to all photos", () => () => E()());
      var Pe = h(Ge, 2);
      bs(Pe, () => "back", () => "Previous day", () => () => L()(p().previous), () => !p().previous);
      var rt = h(Pe, 2);
      bs(rt, () => "next", () => "Next day", () => () => L()(p().next), () => !p().next);
      var it = h(rt, 2);
      r(it), b(ke, Oe);
    }, wt = (ke) => {
      var Oe = p0(), Ge = Xe(Oe);
      a(Ge, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Pe = h(Ge, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = h(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        K(rt, (Bt) => {
          S() && Bt(it);
        });
      }
      var tt = h(rt, 2);
      r(tt);
      var bt = h(tt, 2);
      bs(bt, () => "select", () => "Select", () => () => B()(!0)), b(ke, Oe);
    };
    K(xe, (ke) => {
      e(Ve) ? ke(Be) : p() ? ke(et, 1) : ke(wt, -1);
    });
  }
  Rn(vt, (ke) => Pn?.(ke));
  var _t = h(vt, 2);
  {
    var lt = (ke) => {
      Jr(ke, {
        label: "Filters",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = _0(), rt = Xe(Pe), it = h(f(rt), 2);
          {
            var tt = (ht) => {
              var At = m0(), Ht = Xe(At), Wt = f(Ht), kn = h(Ht, 2);
              I((_n) => N(Wt, _n), [
                () => e(Q) === null ? "" : $e(e(Q), "photo")
              ]), X("click", kn, () => C()()), b(ht, At);
            }, bt = (ht) => {
              var At = w0();
              X("click", At, () => location.assign("/accounts")), b(ht, At);
            };
            K(it, (ht) => {
              e(me).length ? ht(tt) : ls && ht(bt, 1);
            });
          }
          var Bt = h(rt, 2), Ft = f(Bt);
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
          var Pe = k0(), rt = h(Xe(Pe), 2), it = f(rt);
          St(it, 21, () => e(Qe), (ht) => ht.name, (ht, At) => {
            var Ht = b0();
            let Wt;
            var kn = f(Ht), _n = f(kn);
            I(() => {
              Wt = Ye(Ht, 1, "item svelte-cmxzsd", null, Wt, { on: e(At) === e(Ee) }), ge(Ht, "aria-checked", e(At) === e(Ee)), N(_n, e(At).name);
            }), X("click", Ht, () => e(At) !== e(Ee) && k()(e(At).ways[0].value)), b(ht, Ht);
          });
          var tt = h(it, 2);
          {
            var bt = (ht) => {
              var At = y0(), Ht = f(At);
              Lc(Ht, () => "Order", () => e(Ee).ways, l, k), b(ht, At);
            };
            K(tt, (ht) => {
              e(Ee) && ht(bt);
            });
          }
          var Bt = h(tt, 2);
          {
            var Ft = (ht) => {
              var At = x0(), Ht = h(f(At), 2);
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
          var Pe = S0(), rt = f(Pe);
          Id(rt, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return O();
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
          var Pe = M0(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ F(() => s()?.stacking), tt = /* @__PURE__ */ F(() => !v() && u() !== null && u() === d());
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
          var Pe = E0(), rt = h(Xe(Pe), 2);
          Gm(rt, {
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
              m(fe, ""), $()(Pe);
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
          Jm(Oe, {
            get size() {
              return n.size;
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
      at = Ye(je, 1, "title svelte-cmxzsd", null, at, { three: q() && Y() && !p() }), ge(pt, "aria-busy", v()), Rt = Ye(pt, 1, "svelte-cmxzsd", null, Rt, { loading: v() }), N(le, ke), N(Ae, Oe), J = Ye(vt, 1, "glass pill svelte-cmxzsd", null, J, { picking: e(Ve) });
    },
    [
      () => p() ? mr(p().day, "short") : e(Q) === null ? "Photos" : $e(e(Q), "photo"),
      () => [
        p() ? e(Q) !== null && $e(e(Q), "photo") : e(Je),
        e(_e) > 0 && $e(e(_e), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), b(t, Te), jt();
}
qt(["click"]);
const fo = 12, Kd = (t, n, a) => ({ name: "AES-GCM", iv: t, additionalData: new TextEncoder().encode(`${n}/${a}`) });
async function R0(t, n, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(fo)), o = new Uint8Array(await crypto.subtle.encrypt(Kd(s, n, a), t, r)), l = new Uint8Array(fo + o.length);
  return l.set(s), l.set(o, fo), l;
}
const P0 = (t, n, a, r) => crypto.subtle.decrypt(Kd(new Uint8Array(r, 0, fo), n, a), t, new Uint8Array(r, fo)), Wi = "index.json", z0 = /^(sealed|pictures)-(\d+|full)$/, ml = () => navigator.storage.getDirectory(), Ui = (t, n) => `${n ? "pictures" : "sealed"}-${Eo(t)}`;
async function Yi(t) {
  const n = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await ml()).keys()
  ) {
    const [, r, s] = z0.exec(a) ?? [];
    t.includes(r) && n.add(wd(s));
  }
  return [...n];
}
const Gd = () => Yi(["sealed", "pictures"]), Xd = () => Yi(["pictures"]);
async function ui(t, { create: n = !1, plain: a = !1 } = {}) {
  const r = await (await ml()).getDirectoryHandle(Ui(t, a), { create: n });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Wi)).getFile()).text());
  } catch {
  }
  return { folder: r, packs: s };
}
async function Vd(t) {
  (await Xd()).includes(t) && await (await ml()).removeEntry(Ui(t, !0), { recursive: !0 });
}
async function Jd(t) {
  await Vd(t), (await Yi(["sealed"])).includes(t) && await (await ml()).removeEntry(Ui(t, !1), { recursive: !0 });
}
class Zd extends Error {
}
async function Qd(t, n, a) {
  try {
    const r = await (await t.getFileHandle(n, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Zd("could not be written", { cause: r });
  }
}
let O0 = 0;
async function $d(t, n, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => R0(n, Eo(a), l, i))), o = `${Date.now().toString(36)}-${O0++}`;
  return await Qd(t, o, new Blob(s)), { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function C0(t, { name: n, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await t.getFileHandle(n)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function L0(t, n, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await t.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await P0(n, Eo(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const ef = (t, n) => Qd(t, Wi, JSON.stringify(n));
async function tf(t) {
  const n = /* @__PURE__ */ new Set();
  for await (const a of t.keys()) a !== Wi && n.add(a);
  return n;
}
async function nf(t, n) {
  for (const a of n) await t.removeEntry(a);
}
const N0 = {
  goesOn: !0,
  can: () => !0,
  level: () => wd(ya.level()),
  choose: (t) => ya.keep(Eo(t)),
  lock: () => ya.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(t) {
    !ya.version && t && this.level() && ya.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(t) {
    window.addEventListener("photosapp", (n) => t(
      /** @type {CustomEvent} */
      n.detail
    )), t(JSON.parse(ya.told()));
  },
  async settle() {
    ya.sync();
    for (const t of await Gd()) await Jd(t);
    return null;
  }
};
function I0(t) {
  const n = [];
  for (let a = 0; a + 4 <= t.length; ) {
    const r = t[a] * 16777216 + t[a + 1] * 65536 + t[a + 2] * 256 + t[a + 3];
    a += 4, n.push(r && a + r <= t.length ? [a, a + r] : null), a += r;
  }
  return n;
}
const af = "photos.keep", D0 = 4, rf = 3e3, sf = 3e7, zl = () => Math.max(0, Number(localStorage.getItem(af)) || 0), nl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function di({ folder: t, packs: n }) {
  await ef(t, n), nl();
}
async function j0({ edge: t, size: n, list: a }, r, s) {
  const o = await fetch(`/many/${Eo(t)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = I0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || n.packs.push(await $d(n.folder, r, t, c));
}
const Nc = (t) => t.reduce((n, a) => n + a, 0);
async function of(t, n) {
  const a = new AbortController(), r = AbortSignal.any([t, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: D0 }, () => n(r).catch(o))), s;
}
async function F0(t, n, a) {
  const r = [];
  for (const i of await Xd()) {
    const { folder: c, packs: u } = await ui(i, { plain: !0 }), d = await tf(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: w }) => d.has(w)) });
  }
  if (!r.length) return;
  const s = Nc(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > sf ? await lf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await ui(i, { create: !0 }), w = new Set(d.packs.flatMap(({ ids: g }) => g));
      let v = [], p = performance.now();
      const x = async () => {
        const g = v;
        v = [], p = performance.now(), await di(d), await nf(c, g);
      }, _ = await of(n, async (g) => {
        for (let k; !g.aborted && (k = u.shift()); ) {
          const S = k.ids.every((R) => w.has(R)) ? null : await C0(c, k);
          S && d.packs.push(await $d(d.folder, t, i, S)), v.push(k.name), o += Nc(k.sizes), a({ done: o }), performance.now() - p > rf && await x();
        }
      });
      if (await x(), _) throw _;
      if (n.aborted) return;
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
const B0 = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: zl,
  choose(t) {
    localStorage.setItem(af, String(t)), t && navigator.storage?.persist?.();
  },
  async settle({ signal: t, key: n, read: a, show: r, again: s, wifi: o }) {
    const l = zl();
    for (const w of await Gd()) w > l && await Jd(w);
    if (nl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!n) throw new Error("no key");
    if (await F0(n, t, r), t.aborted) return null;
    const i = await a(t), c = [];
    let u = 0, d = 0;
    for (const { edge: w, bytes: v, photos: p } of i) {
      if (w > l || !p.length) continue;
      const { folder: x, packs: _ } = await ui(w, { create: !0 }), g = await tf(x);
      let k = _.filter(({ name: T }) => g.has(T));
      await L0(x, n, w, k) || (k = []);
      const { good: S, missing: R } = Dh(p, k);
      for (const { name: T } of S) g.delete(T);
      await nf(x, g), S.length < _.length && await ef(x, S);
      const O = { folder: x, packs: S }, D = v / p.length;
      d += v, u += D * (p.length - R.length);
      for (const T of Ih(R, Nh(w))) c.push({ size: O, edge: w, list: T, each: D });
    }
    return nl(), t.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (w) => {
      const v = new Set(c.map(({ size: x }) => x)), p = d - u > sf ? await lf() : null;
      try {
        await w();
        let x = performance.now();
        const _ = await of(t, async (g) => {
          for (let k; !g.aborted && (k = c.shift()); ) {
            if (o(), zl() !== l) return void s();
            await j0(k, n, g), u += k.each * k.list.length, g.aborted || r({ done: u }), !(performance.now() - x < rf) && (x = performance.now(), await di(k.size));
          }
        });
        for (const g of v) await di(g).catch(() => {
        });
        if (_) throw _;
      } finally {
        p?.release().catch(() => {
        });
      }
      t.aborted || r({ state: "kept", done: d });
    };
  }
}, la = ya ? N0 : B0, Oo = "photos.keep.views", H0 = 3e4, q0 = 5 * 6e4, W0 = () => "serviceWorker" in navigator && "caches" in window && la.can();
class Ol extends Error {
}
function U0({ onState: t, onSaid: n, views: a }) {
  const r = { level: la.level(), offers: null, state: "", done: 0, total: 0, closed: la.goesOn };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1;
  const d = (C) => {
    Object.assign(r, C), t({ ...r });
  }, w = la.follow ? () => {
  } : d, v = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), p = () => {
    if (v()) throw new Ol();
  }, x = () => navigator.serviceWorker.controller;
  function _() {
    return new Promise((C) => {
      const { port1: L, port2: E } = new MessageChannel();
      L.onmessage = ({ data: B }) => C(B), x().postMessage({ ask: "check", key: !!(la.needsKey && la.level()) }, [E]);
    });
  }
  async function g() {
    if (!x()) return;
    i = Date.now();
    const C = await _();
    if (n(C), !C.signedOut) {
      if (la.signedIn?.(C.who), !C.offline)
        return l = C.key ?? null, S(C.mark);
      i = 0, la.level() && r.state !== "kept" && w({ state: "offline" });
    }
  }
  async function k(C) {
    const L = await fetch("/api/pictures", { signal: C });
    if (!L.ok) throw new Error(`/api/pictures ${L.status}`);
    const E = jh(await L.json());
    return d({ offers: Fh(E) }), E;
  }
  function S(C = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: L } = s;
    u = !1;
    const E = () => navigator.locks.request("keep", { signal: L }, () => R(L, C));
    return o = o.then(E).catch((B) => {
      if (L.aborted) return;
      const W = B instanceof Zd;
      u = B instanceof Ol, w({ state: W ? "full" : u ? "wifi" : "offline" }), !W && !u && (c = setTimeout(() => S(C), H0));
    }), o;
  }
  async function R(C, L) {
    if (C.aborted) return;
    const E = la.level();
    d({ level: E });
    const B = await la.settle({ signal: C, key: l, read: k, show: w, again: () => S(), wifi: p });
    if (!E || C.aborted) return;
    if (v()) {
      if (B) throw new Ol();
      u = await D(L);
      return;
    }
    const W = () => T(C, L);
    await (B ? B(W) : W());
  }
  const O = (C) => `${C} ${JSON.stringify(a().map((L) => L(null)))}`, D = async (C) => !!C && (localStorage.getItem(Oo) !== O(C) || !await caches.has(Oh(C)));
  async function T(C, L) {
    if (!await D(L)) return;
    localStorage.removeItem(Oo);
    const E = O(L);
    for (const B of a())
      for (let W = null; ; ) {
        p();
        const G = await fetch(B(W), { signal: C, priority: "low", headers: { [Ch]: "1" } });
        if (!G.ok) throw new Error(`the lists ${G.status}`);
        if (W = (await G.json()).next, !W) break;
      }
    localStorage.setItem(Oo, E);
  }
  const z = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > q0) && g();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(C) {
      la.follow ? la.follow(d) : d({}), navigator.serviceWorker.addEventListener("message", ({ data: L }) => L.news ? g() : n(L)), document.addEventListener("visibilitychange", z), window.addEventListener("online", z), navigator.connection?.addEventListener?.("change", z), navigator.serviceWorker.addEventListener("controllerchange", () => i && g()), C && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, x() || await new Promise((L) => navigator.serviceWorker.addEventListener("controllerchange", L, { once: !0 })), await g();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : k().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(C) {
      return la.choose(C), localStorage.removeItem(Oo), d({ level: C }), w({ state: C ? "working" : "" }), x() && C ? g() : S();
    },
    /** After a sign-out that did not go through. */
    resume: g,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && la.lock?.(), la.level() > 0 && !!x();
    }
  };
}
const Y0 = [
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
], Ic = "That photo is no longer in the library.", Dc = "The file for that photo is not where it should be.", K0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ic,
  "/api/reveal 404": Ic,
  "/api/reveal 403": Dc,
  "/api/reveal 409": Dc
};
function G0(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Y0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: K0[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function X0(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function V0(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = X0 } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var w = J0(t), v = t.clientWidth / a.width / w, p = t.clientHeight / a.height / w, x = n.left + n.width * u, _ = n.top + n.height * d, g = a.left + a.width * u, k = a.top + a.height * d, S = (x - g) * v, R = (_ - k) * p, O = n.width / a.width, D = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (T, z) => {
      var C = z * S, L = z * R, E = T + z * O, B = T + z * D;
      return `transform: ${c} translate(${C}px, ${L}px) scale(${E}, ${B});`;
    }
  };
}
function J0(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var n = t, a = 1; n !== null; )
    a *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return a;
}
const Z0 = 0.92;
async function Q0(t, n, a) {
  const r = await fetch(t, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, n(s ? Math.min(1, l / s) * Z0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const $0 = (t, n, a) => Math.max(t, n) > a ? { state: "full", pixels: t * n } : { state: "failed" }, ew = (t) => {
  const n = t / 1e6;
  return `${n < 9.95 ? Number(n.toFixed(1)) : Math.round(n)} MP`;
}, tw = (t, n) => !t?.saveData && (t?.type ? ["wifi", "ethernet"].includes(t.type) : n);
var nw = /* @__PURE__ */ Vn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), aw = /* @__PURE__ */ Vn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), rw = /* @__PURE__ */ Vn('<path d="M9 5.6v4M9 12.1v.1"></path>'), sw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), ow = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), lw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function iw(t, n) {
  Dt(n, !0);
  let a = re(n, "state", 3, null), r = re(
    n,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(n, "pixels", 3, 0), o = re(n, "shown", 3, !1), l = re(n, "corner", 19, () => ({ x: 0, y: 0 })), i = re(n, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ F(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ F(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var w = lw();
  let v;
  var p = f(w);
  let x;
  var _ = f(p);
  {
    var g = (k) => {
      var S = ow(), R = Xe(S);
      let O;
      var D = h(f(R));
      {
        var T = (oe) => {
          var ce = nw();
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
      var z = h(D);
      {
        var C = (oe) => {
          var ce = aw();
          b(oe, ce);
        };
        K(z, (oe) => {
          e(u) && oe(C);
        });
      }
      var L = h(z);
      {
        var E = (oe) => {
          var ce = rw();
          b(oe, ce);
        };
        K(L, (oe) => {
          a() === "failed" && oe(E);
        });
      }
      var B = h(R, 2), W = f(B), G = h(B, 2);
      {
        var U = (oe) => {
          var ce = sw(), $ = f(ce);
          I((ee) => N($, ee), [() => ew(s())]), b(oe, ce);
        };
        K(G, (oe) => {
          a() === "full" && oe(U);
        });
      }
      I(() => {
        O = Ye(R, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), N(W, e(d));
      }), b(k, S);
    };
    K(_, (k) => {
      o() && k(g);
    });
  }
  Rn(p, (k) => Pn?.(k)), I(() => {
    v = Vt(w, "", v, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ye(p, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), b(t, w), jt();
}
function cw(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function uw(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function dw(t) {
  return { action: "remove", photos: [t.s] };
}
function fw(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function vw(t) {
  return t?.endsWith("-alone") ?? !1;
}
const hw = 25;
function jc(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = pl(o) * a;
    s + On + l > n && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Fc(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(pl)));
  const o = (d) => {
    const w = jc(t, n, d).length;
    return w * d + On * (w - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < hw && r < s; d++) {
    const w = (r + s) / 2;
    o(w) ? r = w : s = w;
  }
  const l = jc(t, n, r), i = (d) => d.reduce((w, v) => w + v, 0) + On * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, w) => {
    let v = c;
    return d.map((p) => {
      const x = {
        x: Math.round(v),
        y: Math.round(u + w * (r + On)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return v += p + On, x;
    });
  });
}
function Bc(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function gw(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, pw = 8, mw = 2, ww = 2e-3, _w = 0.01, bw = 33, yw = (t, n, a) => Math.max(pw, mw * n / (Math.max(t.w, t.h, 1) * a)), xw = 2.5, kw = ({ deltaY: t, deltaMode: n, ctrlKey: a }) => Math.exp(-t * (n === 1 ? bw : 1) * (a && Math.abs(t) < 50 ? _w : ww));
function Hc(t, n, a, r) {
  const s = Math.max(0, (n - a) / 2);
  return Math.min(Math.max(t, Math.min(0, -s - r)), Math.max(0, s - r));
}
function lo(t, n, a, r, s) {
  return t.scale <= 1 ? $r : {
    scale: t.scale,
    x: Hc(t.x + n, r.w * t.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Hc(t.y + a, r.h * t.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Sw(t, n, a, r, s, o) {
  const l = Math.min(Math.max(t.scale * n, 1), o), i = l / t.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return lo({ ...t, scale: l }, (c - t.x) * (1 - i), (u - t.y) * (1 - i), r, s);
}
const Mw = 8, Ew = 300, Tw = 40, Aw = 60;
function Rw({ onpinch: t, onpan: n, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [_, g] = [...s.values()];
    return g ? { x: (_.x + g.x) / 2, y: (_.y + g.y) / 2, gap: Math.max(1, Math.hypot(_.x - g.x, _.y - g.y)) } : _ && { ..._, gap: 0 };
  }
  function w({ pointerId: _, clientX: g, clientY: k, timeStamp: S }) {
    s.set(_, { x: g, y: k }), i = s.size > 1, l = { x: g, y: k }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function v({ pointerId: _, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.has(_)) return;
    if (s.set(_, { x: g, y: k }), !i) {
      if (Math.hypot(g - l.x, k - l.y) < Mw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const R = d(), [O, D] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) t(R.gap / o.gap, o, O, D);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + O / T * 0.7, y: c.y * 0.3 + D / T * 0.7, at: S }, n(O, D);
    }
    o = R;
  }
  function p({ pointerId: _, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.delete(_)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < Aw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && S - u.at < Ew && Math.hypot(g - u.x, k - u.y) < Tw;
    u = R ? null : { x: g, y: k, at: S }, r({ x: g, y: k }, R);
  }
  function x({ pointerId: _ }) {
    s.delete(_), i = !0, o = d();
  }
  return { down: w, move: v, up: p, cancel: x, moved: () => i };
}
const Cl = (t) => {
  var n = Pw();
  b(t, n);
};
var Pw = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), zw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Ow = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Cw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Lw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Nw = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Iw = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Dw = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), jw = /* @__PURE__ */ M("<div><!> <!></div>"), Fw = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Bw = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Hw = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), qw = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Ww = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), Uw = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Yw = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Kw(t, n) {
  Dt(n, !0);
  const a = (ae, ze = $t, qe = $t, Et = $t) => {
    var It = Ow(), Xt = Xe(It), dn = h(Xt, 2);
    let Dn;
    var or = h(dn, 2);
    {
      var Xr = (fa) => {
        var vn = zw();
        I(() => ge(vn, "src", e(Ve))), Ot("load", vn, (xn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            xn.currentTarget
          );
          jn.classList.add("loaded"), m(Q, Math.max(jn.naturalWidth, jn.naturalHeight), !0), m(me, $0(jn.naturalWidth, jn.naturalHeight, bd));
        }), Ot("error", vn, Be), b(fa, vn);
      };
      K(or, (fa) => {
        ze().id === e(ie) && e(Ve) && e($e) === e(ie) && fa(Xr);
      });
    }
    I(
      (fa, vn, xn) => {
        ge(Xt, "src", fa), ge(Xt, "decoding", gn && !Et() ? "async" : "sync"), ge(dn, "src", vn), ge(dn, "decoding", e(q) >= 0 ? "sync" : "async"), Dn = Ye(dn, 1, "svelte-5g1i2z", null, Dn, xn);
      },
      [
        () => Es(ze().s),
        () => Jo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(oe).has(ze().id) })
      ]
    ), Ot("load", dn, () => m(oe, new Set(e(oe)).add(ze().id), !0)), b(ae, It);
  };
  let r = re(n, "frames", 19, () => []), s = re(n, "cover", 3, null), o = re(n, "origin", 3, null), l = re(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(n, "caption", 3, async () => null), c = re(n, "onsameday", 3, null), u = re(n, "name", 3, null), d = re(n, "onfix", 3, () => {
  }), w = re(n, "fixing", 3, !1), v = re(n, "still", 3, !1), p = re(n, "back", 3, !1), x = re(n, "forward", 3, !1), _ = re(n, "onstep", 3, () => {
  }), g = re(n, "onreveal", 3, null), k = re(n, "ontakeout", 3, null), S = re(n, "seeingOut", 3, !1), R = re(n, "onclose", 3, () => {
  }), O = /* @__PURE__ */ V(Ut(document.documentElement.clientWidth)), D = /* @__PURE__ */ V(Ut(document.documentElement.clientHeight));
  const T = 84, z = 44, C = /* @__PURE__ */ F(() => e(O) < 640), L = /* @__PURE__ */ F(() => e(C) ? 64 : 28), E = /* @__PURE__ */ F(() => e(C) ? 12 : 72), B = /* @__PURE__ */ F(() => r().length > 1), W = /* @__PURE__ */ F(() => e(B) ? `${r().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ F(() => r().findIndex((ae) => ae.id === s()));
  let U = /* @__PURE__ */ V(null), oe = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set()));
  const ce = /* @__PURE__ */ F(() => Math.max(0, e(O) - e(E) * 2)), $ = /* @__PURE__ */ F(() => Math.max(0, e(D) - e(L) - T)), ee = /* @__PURE__ */ F(() => Fc(r(), e(ce), e($)));
  let ue = /* @__PURE__ */ V(null);
  const q = /* @__PURE__ */ F(() => gw(r(), e(ue))), Y = /* @__PURE__ */ F(() => e(ee).map((ae, ze) => ze === e(q) ? Fc([r()[ze]], e(ce), e($))[0] : ae)), ne = /* @__PURE__ */ F(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ F(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(G))]), fe = 200, Se = 500, ve = /* @__PURE__ */ F(() => e(B) ? e(q) : 0);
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
  const Ke = /* @__PURE__ */ F(() => ({ w: e(O), h: e(D) })), Ce = (ae) => ({
    ...e(Y)[ae],
    x: e(Y)[ae].x + e(E),
    y: e(Y)[ae].y + e(L)
  });
  function Qe(ae) {
    e(ve) < 0 || e(Wt) || (ae.preventDefault(), !e(_e) && (Ge(), At(), Ee(kw(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Ee(ae, ze) {
    const qe = Ce(e(ve)), Et = yw(qe, e(Le) === e(ie) ? e(Q) : 0, devicePixelRatio);
    m(he, Sw(e(he), ae, ze, qe, e(Ke), Et)), e(Le) === e(ie) && e(me).state === "failed" && performance.now() - xe > vt && yi(J);
  }
  const Je = 300, ot = 300;
  let yt = 1, Ie = null, Ze = !1, pe = 0, be = 0, Te = 0, je = !1, at = !1, pt = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const Rt = Rw({
    onpinch(ae, ze, qe, Et) {
      if (e(Wt) || e(ye) > 1.01) return;
      if (e(ve) >= 0) {
        const dn = Ce(e(ve)), Dn = Ie && {
          x: dn.x + dn.w / 2 + e(he).x + Ie.x * dn.w * e(he).scale,
          y: dn.y + dn.h / 2 + e(he).y + Ie.y * dn.h * e(he).scale
        };
        Ee(ae, Dn ?? ze), m(he, lo(e(he), qe, Et, dn, e(Ke)));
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
      e(ve) >= 0 && e(ye) <= 1.01 && m(he, lo(e(he), ae, ze, Ce(e(ve)), e(Ke)));
    },
    onthrow(ae, ze) {
      if (e(ve) < 0 || e(he).scale <= 1 || Nt()) return;
      let qe = performance.now();
      const Et = (It) => {
        const Xt = Math.min(Math.max(It - qe, 0), 32);
        if (qe = It, Te = 0, e(ve) < 0 || e(Wt)) return;
        const dn = e(he);
        if (m(he, lo(e(he), ae * Xt, ze * Xt, Ce(e(ve)), e(Ke))), Xt && e(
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
      !ze || e(ve) < 0 || e(Wt) || e(ye) > 1.01 || (pe = performance.now() + Je, Ge(), m(pt, !Nt()), e(he).scale > 1 ? m(he, $r) : Ee(xw, ae));
    }
  });
  function le() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(be);
  }
  function te(ae) {
    ae.target.closest(".lane, .actions, .tools") || (je = Te !== 0, le(), m(pt, !1), yt = 1, Ie = null, Ze = !ae.target.closest(".frame"), Rt.down(ae));
  }
  function Ae(ae) {
    if (ae.pointerType !== "touch") return He();
    Rt.up(ae), (Rt.moved() || je) && (pe = performance.now() + Je);
  }
  function De(ae, ze) {
    performance.now() < pe || (ae !== e(q) ? it(ae, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(q) >= 0 && !e(Wt) && tt(), Je)) : tt());
  }
  function ct(ae) {
    e(he).scale <= 1 || m(_e, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function xt(ae) {
    if (!e(_e)) return;
    const [ze, qe] = [ae.clientX - e(_e).x, ae.clientY - e(_e).y];
    !e(_e).gone && Math.hypot(ze, qe) < 4 || (m(he, lo(e(he), ze, qe, Ce(e(ve)), e(Ke))), m(_e, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(_e)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    m(_e, null);
  }
  const Le = /* @__PURE__ */ F(() => r()[e(ve)]?.id);
  zt(() => {
    e(Le), m(he, $r), m(_e, null), m(pt, !1), le(), pn(() => e(me).state) === "loading" && m(ie, null);
  });
  function ut({ x: ae, y: ze }) {
    const qe = (Et) => {
      const It = Ce(Et);
      return Math.hypot(It.x + It.w / 2 - ae, It.y + It.h / 2 - ze);
    };
    return r().reduce((Et, It, Xt) => qe(Xt) < qe(Et) ? Xt : Et, 0);
  }
  const mt = () => !gn || tw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Mt = /* @__PURE__ */ F(() => {
    const ae = e(he).scale * e(ye);
    if (e(Wt) || ae <= 1.01 && (e(ve) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(We), Et = window.visualViewport, It = e(ve) < 0 ? ut({ x: ze + Et.width / 2, y: qe + Et.height / 2 }) : e(ve);
    return e(Y)[It] && Hh(Math.max(e(Y)[It].w, e(Y)[It].h) * devicePixelRatio * ae) ? r()[It].id : null;
  });
  zt(() => {
    const ae = e(Mt) ?? (e(ve) >= 0 && !e(Wt) && mt() ? e(Le) : null);
    if (!ae) return;
    const ze = setTimeout(() => m(ie, ae, !0), e(Mt) ? fe : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(Mt) && m($e, e(Mt), !0);
  });
  const vt = 1e3;
  let J = /* @__PURE__ */ V(0), xe = 0;
  function Be() {
    xe = performance.now(), m(me, { state: "failed" });
  }
  zt(() => {
    e(J);
    const ae = e(ie), ze = pn(() => r().find((It) => It.id === ae)?.s);
    if (m(Q, 0), m(me, { state: null }), !ze) return;
    const qe = new AbortController();
    let Et = null;
    return m(me, { state: "loading", share: null }), Q0(qh(ze), (It) => !qe.signal.aborted && m(me, { state: "loading", share: It }), qe.signal).then((It) => {
      qe.signal.aborted || (It ? m(Ve, Et = URL.createObjectURL(It), !0) : m(me, { state: "most" }));
    }).catch(() => qe.signal.aborted || Be()), () => {
      qe.abort(), m(Ve, null), Et && URL.revokeObjectURL(Et);
    };
  }), wn(() => {
    const ae = window.visualViewport, ze = () => {
      e(ye) !== ae.scale && At(), m(ye, ae.scale, !0), m(We, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ae.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ae.removeEventListener(qe, ze);
    };
  });
  function et(ae, ze, qe) {
    const Et = ae.id === s() || qe === e(q) ? o() : l().get(ae.id);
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
  const Tt = /* @__PURE__ */ F(() => e(Z)?.id);
  zt(() => {
    const ae = e(Tt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Et = await i()(ae);
        ze && m(lt, Et, !0);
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
    kt?.cancel(), kt = null, m(Pt, null);
  }
  async function Pe(ae, ze) {
    const qe = e(U).querySelector(".frames").getBoundingClientRect(), Et = Oe(ae).getBoundingClientRect();
    if (Ge(), m(ue, ze, !0), Nt() || (m(Pt, r()[ae].id, !0), await Nr(), !e(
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
    const ae = e(q);
    m(he, $r), await Pe(ae, null), rt && e(U) && Oe(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function bt(ae) {
    const ze = e(q) + ae;
    ze < 0 || ze >= r().length || (Ge(), m(ue, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(q), r().length < 2 && m(ue, null), Nr().then(() => {
      document.activeElement === document.body && e(U)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Ft = /* @__PURE__ */ V(!1), ht = 0;
  function At() {
    m(Ft, !1), clearTimeout(ht), ht = setTimeout(() => m(Ft, !0), Bt);
  }
  const Ht = 220;
  let Wt = /* @__PURE__ */ V(!1), kn = 0;
  const _n = 2400, Jn = /* @__PURE__ */ F(() => e(me).state !== null && e(me).state !== "loading");
  let In = /* @__PURE__ */ V(!1);
  zt(() => {
    if (!e(Jn)) return;
    m(In, !0);
    const ae = setTimeout(() => m(In, !1), _n);
    return () => {
      clearTimeout(ae), m(In, !1);
    };
  });
  const Jt = /* @__PURE__ */ F(() => e(me).state !== null && e(he).scale * e(ye) > 1.01 && !e(Wt) && (e(ve) < 0 || e(Le) === e(ie)) && (!e(Jn) || e(In) || !e(Ft)));
  function Zt() {
    e(Wt) || (Ge(), m(he, $r), m(_t, window.scrollY - wt), m(Wt, !0), kn = setTimeout(R(), Ht));
  }
  function Sn(ae, ze = !1) {
    if (e(Wt)) return;
    if (e(q) < 0) {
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
        e(he).scale > 1 ? m(he, $r) : e(q) >= 0 && !e(Wt) ? tt() : Zt();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(U)) {
        if (ae.preventDefault(), ae.repeat || !e(B)) return;
        e(q) >= 0 ? tt() : it(Math.max(0, e(G)), !1);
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
  wn(() => po(Zt)), zt(() => e(q) >= 0 ? po(() => !e(Wt) && tt()) : void 0), wn(() => (e(U)?.focus(), At(), () => {
    kt?.cancel(), le(), clearTimeout(ht), clearTimeout(kn);
  }));
  var tn = Yw();
  Ot("keydown", mn, un), Ot("pointerdown", mn, en), Ot("pointermove", mn, (ae) => (At(), ae.pointerType === "touch" ? Rt.move(ae) : xt(ae))), Ot("pointerup", mn, Ae), Ot("pointercancel", mn, (ae) => (Rt.cancel(ae), He()));
  let ta, na;
  var bn = f(tn);
  let ca, ar;
  St(bn, 31, r, (ae) => ae.id, (ae, ze, qe) => {
    var Et = jw();
    let It, Xt;
    var dn = f(Et);
    {
      var Dn = (vn) => {
        var xn = Cw(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => e(qe) === e(G)), I(() => ge(xn, "aria-label", e(qe) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(G) ? ", the cover" : ""}`)), X("click", xn, (lr) => De(e(qe), lr)), b(vn, xn);
      }, or = (vn) => {
        var xn = Lw(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => !0), b(vn, xn);
      };
      K(dn, (vn) => {
        e(B) ? vn(Dn) : vn(or, -1);
      });
    }
    var Xr = h(dn, 2);
    {
      var fa = (vn) => {
        var xn = Dw();
        let jn;
        var lr = f(xn);
        {
          var Vr = (Ma) => {
            var y = Nw(), A = f(y);
            Cl(A), b(Ma, y);
          }, Ks = (Ma) => {
            var y = Iw(), A = f(y);
            Cl(A), X("click", y, () => d()("cover", e(ze))), b(Ma, y);
          };
          K(lr, (Ma) => {
            e(qe) === e(G) ? Ma(Vr) : Ma(Ks, -1);
          });
        }
        var Er = h(lr, 2);
        I(() => jn = Ye(xn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(Y)[e(qe)].w < 264,
          tiny: e(Y)[e(qe)].w < 130
        })), X("click", Er, () => d()("remove", e(ze))), b(vn, xn);
      };
      K(Xr, (vn) => {
        e(B) && u() && vn(fa);
      });
    }
    I(
      (vn, xn) => {
        It = Ye(Et, 1, "frame svelte-5g1i2z", null, It, vn), Xt = Vt(Et, "", Xt, xn);
      },
      [
        () => ({
          cover: e(qe) === e(G),
          large: e(qe) === e(q),
          top: e(ze).id === e(Pt),
          near: e(qe) === e(ve) && e(he).scale > 1,
          eased: e(qe) === e(ve) && e(pt),
          held: e(qe) === e(ve) && e(_e) !== null,
          flies: e(qe) === e(G) || l().has(e(ze).id) || e(Wt) && e(qe) === e(q)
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
    ), Vv(Et, () => V0, () => ({ duration: e(q) >= 0 || Nt() ? 0 : 220 })), b(ae, Et);
  });
  var Kn = h(bn, 2);
  let Fe;
  var ma = f(Kn);
  {
    var jr = (ae) => {
      var ze = Fw(), qe = f(ze);
      I(() => N(qe, e(ne))), b(ae, ze);
    };
    K(ma, (ae) => {
      e(B) && ae(jr);
    });
  }
  var Fr = h(ma, 2), kr = f(Fr), ua = h(Fr, 2);
  {
    var Br = (ae) => {
      var ze = Bw(), qe = Xe(ze);
      let Et;
      var It = f(qe);
      Cl(It);
      var Xt = h(It, 1, !0), dn = h(qe, 2), Dn = f(dn);
      I(() => {
        Et = Ye(qe, 1, "crown svelte-5g1i2z", null, Et, { on: e(q) === e(G) }), ge(qe, "aria-disabled", e(q) === e(G)), N(Xt, e(q) === e(G) ? "Cover" : "Make cover"), N(Dn, e(C) ? "Take out" : "Take out of stack");
      }), X("click", qe, () => e(q) !== e(G) && d()("cover", e(Z))), X("click", dn, () => d()("remove", e(Z))), b(ae, ze);
    }, Sr = (ae) => {
      var ze = Hw(), qe = h(f(ze)), Et = f(qe);
      I(
        (It) => {
          ze.disabled = !e(lt)?.day, N(Et, It);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), X("click", ze, () => c()(s())), b(ae, ze);
    };
    K(ua, (ae) => {
      e(q) >= 0 && u() ? ae(Br) : c() && ae(Sr, 1);
    });
  }
  var rr = h(ua, 2);
  {
    var ms = (ae) => {
      var ze = qw();
      I(() => ge(ze, "title", e(B) && e(q) < 0 ? "Show the cover in its folder" : null)), X("click", ze, () => g()(e(Z))), b(ae, ze);
    };
    K(rr, (ae) => {
      g() && !(e(C) && e(q) >= 0) && ae(ms);
    });
  }
  var Hr = h(rr, 2);
  {
    var qr = (ae) => {
      var ze = Ww(), qe = f(ze);
      I(() => N(qe, S() ? "Put back" : "Take out")), X("click", ze, () => k()(e(Z))), b(ae, ze);
    };
    K(Hr, (ae) => {
      k() && (!e(B) || e(q) >= 0) && ae(qr);
    });
  }
  var sr = h(Hr, 2);
  {
    var Wr = (ae) => {
      var ze = Uw(), qe = f(ze);
      I(() => N(qe, e(B) ? "Reset stack" : "Put back in stack")), X("click", ze, () => d()("reset")), b(ae, ze);
    }, Ys = /* @__PURE__ */ F(() => e(q) < 0 && u() && (e(B) || vw(u())));
    K(sr, (ae) => {
      e(Ys) && ae(Wr);
    });
  }
  Rn(Kn, (ae) => Pn?.(ae));
  var Ur = h(Kn, 2);
  iw(Ur, ih(() => e(me), {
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
  var Ua = h(Ur, 2);
  let Sa, Yr;
  var da = f(Ua);
  Rn(da, (ae) => Pn?.(ae));
  var Mr = h(Ua, 2);
  let Kr, Gr;
  var nn = f(Mr);
  Rn(nn, (ae) => Pn?.(ae));
  var Na = h(Mr, 2);
  let Zn;
  var Ya = f(Na);
  Rn(Ya, (ae) => Pn?.(ae)), Yn(tn, (ae) => m(U, ae), () => e(U)), I(
    (ae) => {
      ta = Ye(tn, 1, "glass pane svelte-5g1i2z", null, ta, {
        resting: e(Ft),
        leaving: e(Wt),
        still: v(),
        fixing: w()
      }), ge(tn, "aria-label", e(W)), na = Vt(tn, "", na, {
        "--leave": "220ms",
        "touch-action": e(ye) > 1.01 ? "auto" : "none"
      }), ca = Ye(bn, 1, "frames svelte-5g1i2z", null, ca, { one: e(q) >= 0, moving: e(Pt) !== null }), ar = Vt(bn, "", ar, { inset: `${e(L) ?? ""}px ${e(E) ?? ""}px 84px` }), Fe = Ye(Kn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(C) }), N(kr, ae), Sa = Ye(Ua, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(C) }), Yr = Vt(Ua, "", Yr, {
        width: "44px",
        left: `${(e(C) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(da, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(da, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), da.disabled = e(q) >= 0 ? e(q) === 0 : !p(), Kr = Ye(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(C) }), Gr = Vt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(C) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(nn, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(nn, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !x(), Zn = Vt(Na, "", Zn, {
        width: "44px",
        right: `${(e(C) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(Ya, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? mr(e(lt).day, e(C) ? "short" : "long") : ""
    ]
  ), Ot("wheel", tn, Qe), X("click", da, () => Sn(-1)), X("click", nn, () => Sn(1)), X("click", Ya, Zt), Ir(tn, "clientWidth", (ae) => m(O, ae)), Ir(tn, "clientHeight", (ae) => m(D, ae)), b(t, tn), jt();
}
qt(["click"]);
var Gw = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), Xw = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Vw = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Jw = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Zw(t, n) {
  Dt(n, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    m(r, !0), m(s, null);
    try {
      m(a, await Yt.probe(), !0);
    } catch (v) {
      m(s, String(v), !0);
    } finally {
      m(r, !1);
    }
  }
  var l = Jw(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var p = Gw(), x = f(p);
      I(() => N(x, e(s))), b(v, p);
    }, w = (v) => {
      var p = $n(), x = Xe(p);
      {
        var _ = (k) => {
          var S = Xw(), R = f(S);
          I(
            (O) => N(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), b(k, S);
        }, g = (k) => {
          var S = Vw(), R = f(S), O = f(R), D = h(R, 2), T = f(D);
          I(
            (z) => {
              N(O, z), N(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), b(k, S);
        };
        K(x, (k) => {
          e(a).worklist === 0 ? k(_) : k(g, -1);
        });
      }
      b(v, p);
    };
    K(u, (v) => {
      e(s) ? v(d) : e(a) && v(w, 1);
    });
  }
  I(() => {
    i.disabled = e(r), N(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), b(t, l), jt();
}
qt(["click"]);
var Qw = /* @__PURE__ */ M("<button> </button>"), $w = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), e_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), t_ = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), n_ = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), a_ = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), r_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), s_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), o_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), l_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function i_(t, n) {
  Dt(n, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ F(() => e(r)?.state === "running"), u = /* @__PURE__ */ F(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function w() {
    try {
      const Z = await Yt.rebuildStatus();
      m(r, Z, !0), m(o, null), Z.state === "done" && Z.started_at !== e(i) && (m(i, Z.started_at, !0), n.oncomplete?.());
    } catch (Z) {
      m(o, String(Z), !0);
    }
  }
  wn(() => {
    w();
  }), zt(() => {
    if (!e(c)) return;
    const Z = setInterval(w, 700);
    return () => clearInterval(Z);
  });
  async function v() {
    m(s, !0), m(o, null);
    try {
      m(r, await Yt.rebuild(), !0);
    } catch (Z) {
      m(o, String(Z), !0);
    }
  }
  var p = l_(), x = Xe(p), _ = f(x), g = f(_), k = h(_, 2);
  {
    var S = (Z) => {
      var fe = Qw();
      let Se;
      var ve = f(fe);
      I(() => {
        Se = Ye(fe, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), N(ve, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", fe, () => m(s, !0)), b(Z, fe);
    };
    K(k, (Z) => {
      e(r) && e(r).state !== "idle" && Z(S);
    });
  }
  var R = h(x, 2), O = f(R), D = f(O), T = f(D), z = h(D, 2);
  {
    var C = (Z) => {
      var fe = $w(), Se = f(fe);
      I(() => N(Se, e(o))), b(Z, fe);
    };
    K(z, (Z) => {
      e(o) && Z(C);
    });
  }
  var L = h(z, 2), E = f(L);
  {
    var B = (Z) => {
      var fe = fn();
      I(() => N(fe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), b(Z, fe);
    }, W = (Z) => {
      var fe = fn("The grid now matches your rules.");
      b(Z, fe);
    }, G = (Z) => {
      var fe = fn("This can take a few minutes. You can close this and it carries on.");
      b(Z, fe);
    };
    K(E, (Z) => {
      e(r)?.state === "failed" ? Z(B) : e(r)?.state === "done" ? Z(W, 1) : e(c) && Z(G, 2);
    });
  }
  var U = h(L, 2);
  {
    var oe = (Z) => {
      var fe = e_(), Se = f(fe);
      I(() => N(Se, e(r).error)), b(Z, fe);
    };
    K(U, (Z) => {
      e(r)?.state === "failed" && Z(oe);
    });
  }
  var ce = h(U, 2);
  St(ce, 21, () => e(r)?.steps ?? [], ja, (Z, fe) => {
    var Se = s_(), ve = f(Se), he = f(ve), ye = f(he);
    {
      var We = (Je) => {
        var ot = t_();
        b(Je, ot);
      }, Q = (Je) => {
        var ot = n_();
        b(Je, ot);
      }, _e = (Je) => {
        var ot = a_();
        I(() => ge(ot, "r", e(fe).state === "running" ? 4 : 2)), b(Je, ot);
      };
      K(ye, (Je) => {
        e(fe).state === "done" ? Je(We) : e(fe).state === "failed" ? Je(Q, 1) : Je(_e, -1);
      });
    }
    var ie = h(ve, 2), me = f(ie), Ve = h(me), $e = f(Ve), Ke = h(ie, 2), Ce = f(Ke), Qe = h(Ke, 2);
    {
      var Ee = (Je) => {
        var ot = r_(), yt = h(f(ot), 2), Ie = f(yt);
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
  var $ = h(ce, 2);
  {
    var ee = (Z) => {
      var fe = o_(), Se = h(f(fe), 6), ve = f(Se);
      I(() => N(ve, `python -m photolib.restore_state ${e(u) ?? ""}`)), b(Z, fe);
    };
    K($, (Z) => {
      e(u) && Z(ee);
    });
  }
  var ue = h($, 2), q = f(ue), Y = f(q), ne = h(q, 2);
  cl(ne, !0), Yn(R, (Z) => m(l, Z), () => e(l)), I(() => {
    _.disabled = e(c), N(g, e(c) ? "Applying…" : "Apply to grid"), N(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", _, v), Ot("close", R, () => m(s, !1)), X("click", R, (Z) => Z.target === e(l) && m(s, !1)), X("click", ne, () => m(s, !1)), b(t, p), jt();
}
qt(["click"]);
var c_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), qc = /* @__PURE__ */ M("<option> </option>"), u_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), d_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function f_(t, n) {
  Dt(n, !0);
  let a = re(n, "candidate", 3, null), r = re(n, "saving", 3, !1), s = re(n, "counts", 3, null), o = re(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), w = /* @__PURE__ */ F(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ F(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ F(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, D = ea(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${D})`;
    return O > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function _(O, D) {
    const T = { ...a(), [O]: D };
    if (O === "column") {
      const z = i[D] ?? ["="];
      z.includes(T.op) || (T.op = z[0]), T.value = d.has(D) ? 0 : "";
    }
    O === "op" && D === "is null" && (T.value = null), O === "value" && d.has(T.column) && (T.value = Number(D) || 0), n.onedit(T);
  }
  var g = $n(), k = Xe(g);
  {
    var S = (O) => {
      var D = c_(), T = f(D), z = f(T), C = h(T, 2);
      I((L) => N(z, `Showing ${L ?? ""}.`), [() => $o(a()).toLowerCase()]), X("click", C, function(...L) {
        n.onclear?.apply(this, L);
      }), b(O, D);
    }, R = (O) => {
      var D = d_(), T = f(D), z = f(T), C = f(z);
      C.value = C.__value = "exclude";
      var L = h(C);
      L.value = L.__value = "include";
      var E;
      Po(z);
      var B = h(z, 2);
      St(B, 21, () => l, ja, (Q, _e) => {
        var ie = qc(), me = f(ie), Ve = {};
        I(() => {
          N(me, c[e(_e)]), Ve !== (Ve = e(_e)) && (ie.value = (ie.__value = e(_e)) ?? "");
        }), b(Q, ie);
      });
      var W;
      Po(B);
      var G = h(B, 2);
      St(G, 21, () => e(w), ja, (Q, _e) => {
        var ie = qc(), me = f(ie), Ve = {};
        I(() => {
          N(me, u[e(_e)]), Ve !== (Ve = e(_e)) && (ie.value = (ie.__value = e(_e)) ?? "");
        }), b(Q, ie);
      });
      var U;
      Po(G);
      var oe = h(G, 2);
      {
        var ce = (Q) => {
          var _e = u_();
          I(() => hr(_e, a().value ?? "")), X("input", _e, (ie) => _("value", ie.currentTarget.value)), b(Q, _e);
        };
        K(oe, (Q) => {
          e(v) && Q(ce);
        });
      }
      var $ = h(oe, 2), ee = f($);
      ee.value = ee.__value = "end";
      var ue = h(ee);
      ue.value = ue.__value = "0";
      var q;
      Po($);
      var Y = h(T, 2), ne = f(Y), Z = f(ne), fe = f(Z), Se = h(Z, 2), ve = f(Se), he = h(ne, 2), ye = f(he), We = h(he, 2);
      I(
        (Q, _e, ie) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", ro(z, a().decision ?? "exclude")), W !== (W = a().column) && (B.value = (B.__value = a().column) ?? "", ro(B, a().column)), U !== (U = a().op) && (G.value = (G.__value = a().op) ?? "", ro(G, a().op)), q !== (q = Q) && ($.value = ($.__value = Q) ?? "", ro($, Q)), N(fe, e(x)), ge(Se, "title", _e), N(ve, ie), he.disabled = r(), N(ye, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => $p(a()),
          () => $o(a())
        ]
      ), X("change", z, (Q) => _("decision", Q.currentTarget.value)), X("change", B, (Q) => _("column", Q.currentTarget.value)), X("change", G, (Q) => _("op", Q.currentTarget.value)), X("change", $, (Q) => _("at", Q.currentTarget.value)), X("click", he, function(...Q) {
        n.onconfirm?.apply(this, Q);
      }), X("click", We, function(...Q) {
        n.onclear?.apply(this, Q);
      }), b(O, D);
    };
    K(k, (O) => {
      a() && n.screen.rule === !1 ? O(S) : a() && O(R, 1);
    });
  }
  b(t, g), jt();
}
qt(["click", "change", "input"]);
var v_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), h_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), g_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), p_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function m_(t, n) {
  Dt(n, !0);
  let a = re(n, "rules", 19, () => []), r = re(n, "unmatched", 3, null), s = re(n, "busy", 3, !1);
  var o = p_(), l = f(o), i = h(f(l));
  {
    var c = (_) => {
      var g = v_(), k = f(g);
      I(() => N(k, a().length)), b(_, g);
    };
    K(i, (_) => {
      a().length && _(c);
    });
  }
  var u = h(l, 2), d = f(u), w = h(u, 2), v = f(w);
  St(v, 19, a, (_) => _.id, (_, g, k) => {
    var S = h_(), R = f(S), O = f(R), D = h(R, 2), T = f(D), z = h(D, 2);
    let C;
    var L = f(z), E = h(z, 2), B = f(E), W = h(E, 2), G = f(W), U = h(G, 2), oe = h(U, 2);
    I(
      (ce, $, ee) => {
        N(O, e(k) + 1), ge(D, "title", e(g).predicate), N(T, ce), C = Ye(z, 1, "dec svelte-aof9c2", null, C, { exclude: e(g).decision === "exclude" }), N(L, e(g).decision === "exclude" ? "Exclude" : "Keep"), N(B, `${$ ?? ""} files · ${ee ?? ""}`), G.disabled = s() || e(k) === 0, ge(G, "aria-label", `Move rule ${e(k) + 1} up`), U.disabled = s() || e(k) === a().length - 1, ge(U, "aria-label", `Move rule ${e(k) + 1} down`), oe.disabled = s(), ge(oe, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => $o(e(g).term),
        () => ft(e(g).paths),
        () => ea(e(g).bytes)
      ]
    ), X("click", G, () => n.onmove(e(g), e(k) - 1)), X("click", U, () => n.onmove(e(g), e(k) + 1)), X("click", oe, () => n.ondelete(e(g))), b(_, S);
  });
  var p = h(v, 2);
  {
    var x = (_) => {
      var g = g_(), k = h(f(g), 6), S = f(k);
      I((R, O) => N(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => ft(r().paths),
        () => ea(r().bytes)
      ]), b(_, g);
    };
    K(p, (_) => {
      r() && _(x);
    });
  }
  I(() => N(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), b(t, o), jt();
}
qt(["click"]);
function al(t) {
  return t.k ?? t.s;
}
function ys(t) {
  const n = t.m ?? [t];
  return {
    key: al(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function w_(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || __(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function __(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Wc(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function Ll(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function b_(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function y_(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${cf(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function cf(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function x_(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return y_(t) + `
` + a;
}
function k_() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Wn(t[u.from]) !== Wn(t[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, w, v, p = null, x = !1, _ = Us) {
      (!(d === r && w === s && p === o && x === l && _ === i) || u[0] !== t[0] || u.length < a) && (n = [], a = 0, r = d, s = w, o = p, l = x, i = _), t = u, !(r <= 0) && (a = qo(n, t, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Gn(n, u, u);
      if (!d) return;
      const w = n[d[0]];
      return c(w) ? null : Dr(t, w.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => n.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => n[uf(n, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Gn(n, u, u);
      if (!d) return -1;
      const w = n[d[0]];
      return (w.top < u ? n[d[0] + 1] ?? w : w).from;
    },
    step: (u, d, w, v) => S_({ rows: n, items: t, width: r, look: s }, u, d, w, v)
  };
}
function uf(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function S_({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = uf(t, s);
  let w;
  if (o === "ArrowUp") w = d - 1;
  else if (o === "ArrowDown") w = d + 1;
  else if (o === "PageUp") w = Math.min(d - 1, g(t[d].top - l));
  else if (o === "PageDown") w = Math.max(d + 1, g(t[d].top + l));
  else return null;
  const v = wr(t[d], n, a, r)[s - t[d].from], p = i ?? v.x + v.w / 2;
  if (w < 0 || w >= t.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: wr(t[w], n, a, r).reduce(
    (k, S) => x(S) < x(k) ? S : k
  ).index, goal: p };
  function g(k) {
    return Gn(t, k, k)[0];
  }
}
function M_(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: _, top: g }, k) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: g, end: Math.max(g, Math.min(n, t[k + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const w = d ? s.find((_) => _.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((_) => {
    const g = { year: _.year, y: p, tall: u + (_ === w ? 12 * c : 0), slots: Array(12).fill(null) }, k = _ === w ? c : Math.max(0, u - c) / 12;
    for (const S of _.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      g.slots[O] = { ...S, y: p + c + O * k, tall: k };
    }
    return p += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function Nl({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var E_ = /* @__PURE__ */ M("<b> </b>"), T_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), A_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function R_(t, n) {
  Dt(n, !0);
  let a = re(n, "months", 19, () => []), r = re(n, "hidden", 3, !1);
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
  const w = /* @__PURE__ */ F(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ F(() => M_(a(), e(w), e(l), e(d))), p = /* @__PURE__ */ F(() => e(v).rungs), x = /* @__PURE__ */ F(() => e(i) === null || !e(p).length ? null : Nl(e(v), e(i))), _ = /* @__PURE__ */ F(() => {
    const B = Array.from({ length: 12 }, (W, G) => wg(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? B.reverse() : B;
  });
  zt(() => {
    const B = e(o)?.slice(0, 4);
    if (e(c) || !B) return;
    const W = setTimeout(() => m(d, B, !0), s);
    return () => clearTimeout(W);
  });
  let g = null;
  zt(() => {
    r() || !a().length || (g = null, pn(S));
  });
  function k({ day: B, top: W }) {
    window.scrollTo(0, W), g = { day: B, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const B = g ? g.day : n.dayAt(window.scrollY);
    B !== void 0 && B?.slice(0, 7) !== e(o)?.slice(0, 7) && m(o, B, !0), e(o) && m(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (B) => Math.max(0, Math.min(e(l), B.clientY - B.currentTarget.getBoundingClientRect().top));
  function O(B) {
    B.button !== 0 || !e(p).length || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), m(c, !0), m(i, R(B), !0), k(Nl(e(v), e(i))));
  }
  function D(B) {
    const W = e(i);
    m(i, R(B), !0), e(c) && e(i) !== W && k(Nl(e(v), e(i)));
  }
  function T(B) {
    m(c, !1), m(i, null), B.pointerType !== "mouse" && m(u, !1);
  }
  function z() {
    e(c) || (m(u, !1), m(i, null));
  }
  var C = A_();
  let L, E;
  St(C, 21, () => a().length > 1 ? e(p) : [], (B) => B.year, (B, W) => {
    const G = /* @__PURE__ */ F(() => e(o)?.startsWith(e(W).year));
    var U = T_();
    let oe, ce;
    var $ = f(U);
    let ee;
    var ue = f($), q = h($, 2);
    St(q, 17, () => e(W).slots, ja, (Y, ne, Z) => {
      var fe = E_();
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
            aim: e(ne) && e(ne).day === e(x)?.day
          })
        ]
      ), b(Y, fe);
    }), I(
      (Y, ne) => {
        oe = Ye(U, 1, "rung svelte-13u5rpl", null, oe, { open: e(v).named && e(W).year === e(d) }), ce = Vt(U, "", ce, { "--y": `${e(W).y ?? ""}px` }), ee = Ye($, 1, "svelte-13u5rpl", null, ee, Y), N(ue, ne);
      },
      [
        () => ({
          here: e(G),
          aim: e(x)?.day.startsWith(e(W).year)
        }),
        () => e(W).year.slice(2)
      ]
    ), b(B, U);
  }), I(() => {
    L = Ye(C, 1, "edge svelte-13u5rpl", null, L, { using: e(u) }), ge(C, "hidden", r()), E = Vt(C, "", E, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), Ot("pointerenter", C, () => m(u, !0)), X("pointerdown", C, O), X("pointermove", C, D), X("pointerup", C, T), Ot("pointercancel", C, T), Ot("pointerleave", C, z), Ir(C, "clientHeight", (B) => m(l, B)), b(t, C), jt();
}
qt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, P_ = rs * rs / 2, ur = 32, Uc = 24, Yc = 8, z_ = 3, O_ = 15e3, C_ = 2, L_ = 4, N_ = 80;
function I_(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let w = [], v = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), _ = 0, g = 0, k = 0, S = 0, R = !1, O = !1;
  function D(W) {
    if (!O) {
      w = W.slice(0, ur * (R ? s.length : Uc)), v = new Set(w);
      for (let G = w.length - 1; G >= 0; G--) {
        const U = o.get(w[G]);
        U !== void 0 && (o.delete(w[G]), o.set(w[G], U));
      }
      T();
    }
  }
  function T() {
    const W = performance.now();
    for (; !O && k < z_ && u.length < Yc * 2; ) {
      const G = [];
      for (const U of w)
        if (!(o.has(U) || i.has(U) || W - (c.get(U) ?? -1 / 0) < O_) && G.push(U) === Yc)
          break;
      if (!G.length) return;
      for (const U of G) i.add(U);
      z(G);
    }
  }
  async function z(W) {
    k++;
    try {
      const G = await fetch("/g?l=" + W.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const U = new Uint8Array(await G.arrayBuffer());
      let oe = W.length;
      W.forEach((ce, $) => {
        if (U[$] !== 1) {
          c.set(ce, performance.now()), i.delete(ce);
          return;
        }
        u.push({ hash: ce, data: U.subarray(oe, oe += P_) });
      });
    } catch {
      for (const G of W)
        c.set(G, performance.now()), i.delete(G);
    }
    k--, !O && (u.length && !S && (S = requestAnimationFrame(E)), T());
  }
  function C() {
    for (; !R; ) L();
    if (l.length) return l.pop();
    for (const [W, G] of o)
      if (!(v.has(W) || p.has(W)))
        return o.delete(W), G;
    return null;
  }
  function L() {
    const W = t.createTexture();
    if (t.bindTexture(r, W), t.texStorage3D(r, 1, n, rs, rs, ur), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(W), R = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const G = s.push(W) * ur - ur;
    for (let U = ur - 1; U >= 0; U--) l.push(G + U);
    R = s.length === Uc;
  }
  function E() {
    if (S = 0, O) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const W = performance.now() + 2;
    for (; u.length && d.length < L_ && performance.now() < W; ) {
      for (let G = 0; G < C_ && u.length; ) {
        const { hash: U, data: oe } = u.shift();
        if (i.delete(U), !v.has(U)) continue;
        const ce = C();
        if (ce === null) {
          c.set(U, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(ce / ur)]), t.compressedTexSubImage3D(r, 0, 0, 0, ce % ur, rs, rs, 1, n, oe), o.set(U, ce), x.add(U), G++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (S = requestAnimationFrame(E)), x.size && !g && (g = setTimeout(B, Math.max(0, _ + N_ - performance.now()))), T();
  }
  function B() {
    g = 0, _ = performance.now();
    const W = x;
    x = /* @__PURE__ */ new Set(), a(W);
  }
  return {
    SIDE: rs,
    want: D,
    /** Where a photograph's is, or null. */
    find(W) {
      const G = o.get(W);
      return G === void 0 ? null : { texture: s[Math.floor(G / ur)], layer: G % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(W) {
      p = W;
    },
    stop() {
      O = !0, cancelAnimationFrame(S), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const Rr = 256, Kc = Rr * Rr / 2, D_ = 0.9, xs = 256, j_ = 128, F_ = 64, Gc = 2, B_ = 2, H_ = 5e3, q_ = 8, W_ = 16, U_ = 4, Y_ = 5, Xc = 1, Vc = [4, 4, 4, 4, 3, 2], Il = 21, Ki = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, K_ = 12, G_ = `#version 300 es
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
}`, X_ = `#version 300 es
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
function fi(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Jc(t, n, { x: a, y: r, w: s, h: o }) {
  return Bi(t, n, s, o).map(({ rest: l }) => {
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
const vi = (t) => t > Rr * D_;
function V_(t, n, a, r, s) {
  const o = s ? a - n * (1 + Xc) : n * Xc;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function J_(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, G_], [t.FRAGMENT_SHADER, X_]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function Z_(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? J_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), v = [];
  let p = 0, x = !1, _ = !1;
  r.useProgram(o);
  const g = (Ie) => r.getUniformLocation(o, Ie), k = g("size"), S = g("from"), R = g("to"), O = g("turn"), D = g("spread"), T = g("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Vc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const C = I_(r, l, (Ie) => {
    for (const Ze of Ie) ye.has(Ze) && (Q = !0);
    Q && n.arrived();
  }), L = [];
  let E = 0, B = !1, W = 0, G = 0;
  function U() {
    for (; !_ && !x && !B && E < Gc && E + L.length < Gc + B_; ) {
      const Ie = n.next(F_);
      if (!Ie.length) break;
      for (const Ze of Ie) d.add(Ze);
      ce(Ie);
    }
    _ || E || L.length || (w.size && !x && !G && W < q_ && (G = setTimeout(oe, H_ * 2 ** Math.min(W++, 4))), n.idle());
  }
  function oe() {
    clearTimeout(G), G = 0, B = !1;
    for (const Ie of w) d.delete(Ie);
    w.clear(), U();
  }
  async function ce(Ie) {
    E++;
    try {
      const Ze = await fetch("/g?s=" + Ie.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const pe = new Uint8Array(await Ze.arrayBuffer()), be = Ie.filter((Te, je) => pe[je] === 1);
      be.length && (L.push({ hashes: be, data: pe.subarray(Ie.length) }), W = 0), Ie.forEach((Te, je) => pe[je] === 1 || w.add(Te));
    } catch {
      for (const Ze of Ie) w.add(Ze);
      B = !0;
    }
    E--, !_ && (L.length && ue(), U());
  }
  const $ = [];
  let ee = 0;
  function ue() {
    !ee && !_ && (ee = requestAnimationFrame(q));
  }
  function q() {
    if (ee = 0, _) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Ze = !1;
    for (; L.length && !x && $.length < U_ && performance.now() < Ie; ) {
      const pe = L[0], be = p % xs;
      if (be === 0 && !Y()) break;
      const Te = Math.min(W_, pe.hashes.length, xs - be);
      r.bindTexture(i, v[Math.floor(p / xs)]), r.compressedTexSubImage3D(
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
        u.set(je, p++), he.has(je) && (Q = !0);
      pe.data = pe.data.subarray(Te * Kc), pe.hashes.length || L.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    x && (L.length = 0), Ze && n.arrived(), L.length && ue(), U();
  }
  function Y() {
    if (v.length >= j_)
      return x = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ie), !0);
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
    Ze === Z && Ie === fe && pe === Se || (Z = Ze, fe = Ie, Se = pe, a.width = Math.round(Ie * pe), a.height = Math.round(Ze * pe), a.style.width = Ie + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), ve = !0);
  }
  function Ve({ rows: Ie, items: Ze, width: pe, look: be, top: Te, upward: je, vh: at, whole: pt, between: Rt }) {
    if (_ || pe <= 0) return;
    const le = window.devicePixelRatio || 1, te = Math.min(at * Y_, Math.ceil(pt), Math.floor(c / le));
    if (a.hidden = te <= 0, a.hidden) return;
    me(pe, te, le), ie() && (ve = !0);
    const Ae = V_(Te, at, Z, pt, je), De = Te - ne < at * (je ? 2 : 0.25) && ne > 0 || ne + Z - Te - at < at * (je ? 0.25 : 2) && ne + Z < pt;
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
      let vt = Mt === void 0 ? null : v[Math.floor(Mt / xs)], J = Mt === void 0 ? -1 : Mt % xs;
      const xe = vi(Math.max(He.w, He.h, Le.w, Le.h) * je);
      if (ut <= 0 && (xe || Mt === void 0)) {
        const Ne = C.find(De.s);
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
      const Le = Ze[De], ut = u.has(Le.s) ? [0, 0, 0] : n.colour(Le);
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
        pe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, K_ * Se), Ce(Ze, be.reduce((Te, { floats: je }) => Te + je, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Te, floats: je } of be)
          r.bindTexture(i, Te), r.uniform1f(T, v.includes(Te) ? Rr : C.SIDE), Ce(Ze, je), Ze += je;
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
    a.hidden = !1, me(be, Math.max(Z, je), at), (Te < ne || Te + je > ne + Z) && (ne = Te < ne ? Te : Te + je - Z, a.style.transform = "translateY(" + ne + "px)"), ie(), ve = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Ee?.near !== Ie.near || Q) && (Ee = { near: Ie.near, set: $e(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), C.pin(We)), r.uniform1f(S, (Ze[0] + Te - ne) * at), r.uniform1f(R, (Ze[1] + Te - ne) * at), r.uniform1f(O, pe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + Z - Te - je) * at), a.width, Math.ceil(je * at) + 1), Ke(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ee = null, C.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(O, 0), ve = !0;
  }
  function yt() {
    _ = !0, clearTimeout(G), cancelAnimationFrame(ee), L.length = 0, u.clear(), C.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (yt(), n.lost());
  }), t.prepend(a), {
    paint: Ve,
    glide: Je,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => We.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      W = 0, B ? oe() : U();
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
const zn = 8, es = 18, Ar = 5, rl = 24, Q_ = 3, $_ = 380, Zc = 50, eb = 16, df = (t, n, a) => t + (n - t) * a;
function Dl(t, n, a, r, s = () => 0) {
  return Bi(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = df(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Os = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Qc = /* @__PURE__ */ new Map();
function tb(t, n) {
  const a = `${t} ${n}`;
  let r = Qc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ki[t];
  r = document.createElement("canvas"), r.width = Math.round((rl * 2 + 1) * n), r.height = Math.round((zn * 2 + es + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, rl * 2 + 1 - (zn - u) * 2, 200, Ar + u);
  };
  c(0), i.fillStyle = Os(o);
  for (const [u, d, w] of [l.slice(3), l.slice(0, 3)])
    w && (i.shadowColor = Os(o, w), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Os(s, s[3]), i.fill(), Qc.set(a, r), r;
}
function nb({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set();
  let v = 0;
  function p(T) {
    T && u.add(T), v ||= requestAnimationFrame((z) => {
      v = 0;
      for (const E of d) E.draw(z);
      const C = performance.now() + Q_, L = [...u].map((E) => ({ one: E, near: a(E.el) }));
      L.sort((E, B) => Number(B.near) - Number(E.near));
      for (const { one: E, near: B } of L) {
        if (!B && performance.now() > C) break;
        u.delete(E), E.draw(z);
      }
      (u.size || d.size) && p();
    });
  }
  function x(T, z) {
    s.set(T, z), s.size > r && s.delete(s.keys().next().value);
  }
  function _(T) {
    const z = o.get(T);
    o.delete(T);
    for (const C of z ?? []) C.came(T);
  }
  function g() {
    if (i || c || !n) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [z, C] of T)
        C ? x(z, C) : o.has(z) && k(z), s.has(z) && _(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        k(T), s.has(T) && _(T);
    }, i;
  }
  function k(T) {
    if (l.has(T)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = t(T), z.complete && z.naturalWidth) {
      x(T, z);
      return;
    }
    l.set(T, z);
    const C = (L) => {
      l.get(T) === z && (l.delete(T), L && x(T, z), _(T));
    };
    z.decode().then(() => C(!0), () => C(!1));
  }
  function S(T) {
    const z = s.get(T);
    return z ? (s.delete(T), s.set(T, z), !0) : !1;
  }
  function R(T, z, C = null) {
    let L = T.filter((B) => !S(B));
    const E = L.length && C ? g() : null;
    E || L.forEach(k), L = L.filter((B) => !s.has(B));
    for (const B of L)
      o.has(B) || o.set(B, /* @__PURE__ */ new Set()), o.get(B).add(z);
    return E && E.postMessage({ need: L, list: C() }), L;
  }
  function O(T, z) {
    const C = o.get(T);
    C?.delete(z), !(!C || C.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function D() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const z = T.getContext("2d", { willReadFrequently: !0 }), C = /* @__PURE__ */ new Set();
    let L = null, E = !1, B = 0, W = 0, G = [], U = [];
    const oe = { el: T, came: ce, draw: $ };
    function ce(q) {
      C.delete(q), C.size || p(oe);
    }
    function $(q, Y = !1) {
      if (!L) return;
      const { frames: ne, w: Z, h: fe, look: Se, tint: ve } = L;
      let he = !1;
      U = ne.map((Ce, Qe) => {
        const Ee = Math.min(1, Math.max(0, (q - W - Zc - (Qe + 1) * eb) / $_));
        return he ||= Ee < 1 && G[Qe] !== B, df(G[Qe] ?? 0, B, 1 - (1 - Ee) ** 3);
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
    function ee({ x: q, y: Y, w: ne, h: Z }, fe, Se, ve, he, ye, We, Q) {
      const { shine: _e, dim: ie, rim: me } = Ki[he];
      if (Q) {
        const Je = (ot, yt) => {
          z.beginPath(), z.roundRect(q - ot, Y - ot, ne + ot * 2, es - Y + Ar * 2, Ar + ot), z.fillStyle = yt, z.fill();
        };
        Je(1, Os(me, me[3])), Je(0, Os(Se.map((ot) => ot * (1 - ie * ve))));
        return;
      }
      const Ve = tb(he, ye), $e = Math.min(rl, ne / 2 + zn) * ye, Ke = Math.min(Z, es - Y), Ce = (Je, ot, yt, Ie, Ze) => z.drawImage(Ve, Je, 0, ot, Ze * ye, yt, Y - zn, Ie, Ze);
      Ce(0, $e, q - zn, $e / ye, zn + Ke), Ce(rl * ye, ye, q - zn + $e / ye, ne + zn * 2 - $e * 2 / ye, zn + 1), Ce(Ve.width - $e, $e, q + ne + zn - $e / ye, $e / ye, zn + Ke);
      const Qe = (Je = 0) => z.roundRect(q, Y + Je, ne, Ke + Ar, [Ar, Ar, 0, 0]);
      z.save(), z.beginPath(), Qe(), z.fillStyle = Os(Se), z.fill(), z.clip();
      const Ee = s.get(fe.s);
      if (Ee) {
        const [Je, ot] = fi({ w: Ee.width, h: Ee.height }, ne, Z), [yt, Ie] = [Ee.width * Je, Ee.height * ot], [Ze, pe] = [(Ee.width - yt) / 2, (Ee.height - Ie) / 2];
        z.drawImage(Ee, Ze, pe, yt, Ie * Ke / Z, q, Y, ne, Ke);
      }
      z.globalAlpha = We ? 0.5 : ie * ve, z.fillStyle = We || "#000", z.fillRect(q, Y, ne, Ke), _e && (z.beginPath(), Qe(), Qe(1), z.globalAlpha = _e, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ue() {
      for (const q of C) O(q, oe);
      C.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, Y, ne, Z, fe, Se = null) {
        ue(), L = { frames: q, w: Y, h: ne, look: Z, tint: fe ?? [0.12, 0.12, 0.14] }, T.hidden = !1, w.add(oe), [B, W, G] = [0, 0, q.map(() => 0)];
        for (const ve of R(q.map(({ s: he }) => he), oe, Se)) C.add(ve);
        $(performance.now(), C.size > 0);
      },
      /** The cover is another size. */
      resize(q, Y) {
        L && (Object.assign(L, { w: q, h: Y }), $(performance.now()));
      },
      hide() {
        L && (ue(), L = null, E = !1, T.hidden = !0, w.delete(oe), u.delete(oe), d.delete(oe));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !L || B === Number(q) || ([G, B, W] = [U, Number(q), performance.now()], q || (W -= Zc), d.add(oe), p(oe));
      },
      /** Selected, or not any more. */
      wash(q) {
        E !== q && (E = q, L && p(oe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!L) return /* @__PURE__ */ new Map();
        const q = Dl(L.look, L.frames.length, L.w, L.h, (Y) => U[Y]);
        return new Map(L.frames.map(({ id: Y }, ne) => [Y, q[ne]]));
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
        const C = /* @__PURE__ */ new Set(), L = {
          came(E) {
            C.delete(E), C.size || z();
          }
        };
        for (const E of R(T, L)) C.add(E);
        C.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of w) p(T);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const ab = 1.35, rb = 1.55, sb = 1.1, ob = 25, lb = 15;
function ib({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? ob : lb, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, w = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(w) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: w };
}
function $c(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = Hi.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? rb : ab));
  return a ? l.find((i) => s(a(i), a(t)) >= sb) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const eu = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function cb(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function ub({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function db(t, n, a, r) {
  const s = (_, g) => {
    const k = _.rows[g];
    return wr(k, _.items, _.width, _.look).map(({ index: S, x: R, w: O, dy: D }) => ({
      index: S,
      x: R,
      y: k.top + D,
      w: O,
      h: k.height - D,
      top: k.top
    }));
  }, o = Gn(t.rows, ...a), l = Gn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = vb(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), w = [], v = ({ x: _, w: g }) => _ + g <= 0 || _ >= t.width, p = (_, [g, k]) => _.top + _.height >= g && _.top <= k;
  for (const [_, g] of u) {
    if (!p(t.rows[_], a) && !p(n.rows[g], r)) continue;
    const k = s(t, _), S = s(n, g), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), D = (T, z) => T[z - T[0].index];
    for (const T of k) {
      const { index: z } = T, C = z >= R && z <= O, L = z < R ? R : O, E = C ? D(S, z) : tu(T, D(k, L), D(S, L));
      w.push({ index: z, a: T, b: E, only: C ? 0 : -1, fade: C || v(E) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: z } = T;
      if (z >= R && z <= O) continue;
      const C = z < R ? R : O, L = tu(T, D(S, C), D(k, C));
      w.push({ index: z, a: L, b: T, only: 1, fade: v(L) ? 0 : 1 });
    }
  }
  const x = (_, g, k, S, R) => {
    const [O, D] = sl(_.rows, i, c);
    for (let T = O; T <= D; T++) {
      if (S.has(T) || !p(_.rows[T], k)) continue;
      const z = hb(_, g, S, T);
      for (const C of s(_, T)) {
        const L = z(C);
        w.push({ index: C.index, a: R < 0 ? C : L, b: R < 0 ? L : C, only: R, fade: R });
      }
    }
  };
  return x(t, n, a, u, -1), x(n, t, r, d, 1), w;
}
function sl(t, n, a) {
  const r = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(n), r(a - 1)];
}
function fb(t, n, a) {
  let [r] = sl(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function vb(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = sl(t, a, r), [c, u] = sl(n, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const _ = Math.min(t[p].to, n[x].to) - Math.max(t[p].from, n[x].from), g = Math.abs(t[p].top + t[p].height / 2 - s);
    _ > 0 && d.push({ i: p, j: x, worth: _ / (1 + 2 * g / o) }), t[p].to < n[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const w = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    w.has(p) || v.has(x) || (w.set(p, x), v.set(x, p));
  return { ofA: w, ofB: v };
}
function tu(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function hb(t, n, a, r) {
  const s = n.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let p = r + v; t.rows[p] && Math.abs(p - r) < 12; p += v)
      if (a.has(p)) return { here: o(t.rows[p]), there: o(n.rows[a.get(p)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, w = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + w - i, top: v.top + w - i });
}
const nu = 2500, gb = 6e4, pb = 1500, au = 2, mb = 200, ru = 0.5, wb = 2, _b = 2, bb = 3e3, yb = 4, su = 1, jl = 2, ou = 4, xb = 3e7, Co = 1.2, Lo = 110, kb = 40, Sb = 2200, lu = 120, Mb = 450, Eb = 4, Tb = 80, iu = 150, Ab = 900, Rb = 4, Pb = 400, ks = 8, zb = 12, Ob = 4, Cb = 48, cu = 4, uu = 1, Lb = 200, En = /* @__PURE__ */ new WeakMap();
function Nb(t) {
  return En.get(t).photo.getBoundingClientRect();
}
function Ib(t) {
  const { cards: n, photo: a, deck: r } = En.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Db(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const w = nb({
    address: uc,
    online: gn,
    seen: (y) => lt.has(Number(y.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let v = 0;
  const p = [];
  let x = 0, _ = null, g = a.look ?? "plain", k = g, S = a.order ?? null, R = a.beside ?? !1, O = a.tall ?? Us, D = zs(O), T = 0, z = null, C = null, L = null, E = null, B = !1, W = !1, G = 0, U = 0, oe = 0, ce = a.onState || (() => {
  }), $ = !0, ee = 0, ue = !1, q = !1, Y = null, ne = !1;
  const Z = () => B || p.length > 0;
  function fe(y) {
    y.length && !r.length && (x = Math.max(x, Wn(y[0])));
    for (const A of y) (Wn(A) <= x ? r : p).push(A);
    a.folded?.(p.length ? Wn(p[0]) : null, _);
  }
  function Se(y) {
    if (G <= 0) return;
    const A = s.length, j = Fe ? Fe.began : D;
    if (v = qo(s, r, v, G, y, g, S, R, j), s.length > A) {
      const H = s[s.length - 1];
      T = H.top + H.height + On;
      for (const se of s.slice(A)) o.push(...Rl(se, r, G, g));
    }
    he();
  }
  function ve() {
    const y = _ ? _.reduce((se, we) => se + (we.t <= x ? we.tiles : 0), 0) : C;
    if (y === null || Z() || G <= 0 || v >= y) return 0;
    const A = s.length ? v / s.length : Math.max(1, G / D), j = s.length ? T / s.length : D + On, H = Math.round((y - v) / A * j);
    return Math.max(0, Math.min(H, xb - T));
  }
  function he() {
    t.style.height = T + ve() + "px", n.style.top = Math.max(0, T - 1) + "px";
  }
  function ye() {
    return window.scrollY - t.offsetTop;
  }
  function We(y) {
    for (const se of [c, i])
      for (let we = se.length - 1; we >= 0; we--)
        if (se[we].classList.contains("stacked") === y) return se.splice(we, 1)[0];
    const A = document.createElement("div");
    A.className = y ? "tile stacked" : "tile", A.tabIndex = -1;
    const j = document.createElement("div");
    j.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      En.get(A).thumbed = !0, Ze(A);
    }), H.addEventListener("error", () => A.classList.add("missing")), j.appendChild(H), A.appendChild(j), En.set(A, { img: H, photo: j, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Q(y, A, j = !1) {
    const H = En.get(A);
    for (const se of [H.img, ...H.cards.map((we) => we.firstChild)])
      se.complete || se.removeAttribute("src");
    if (Ie(H), H.deck?.hide(), H.asked = H.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(y), _t.delete(y), H.kept = j && !A.contains(document.activeElement), H.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function _e(y) {
    const A = En.get(y);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((H) => H.firstChild.complete) && y.classList.add("dealt");
  }
  function ie(y, A) {
    const j = En.get(y);
    for (!d && !j.deck && (j.deck = w.create(), y.insertBefore(j.deck.el, j.photo)); d && j.cards.length < A; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const se = document.createElement("img");
      se.decoding = "async", se.draggable = !1, se.fetchPriority = "low", se.addEventListener("load", () => {
        H.classList.add("in"), _e(y);
      }), se.addEventListener("error", () => _e(y)), H.appendChild(se), y.insertBefore(H, y.firstChild), H.style.setProperty("--deep", String(j.cards.length + 1)), j.cards.push(H);
    }
    j.tally || (j.tally = document.createElement("span"), j.tally.className = "tally-chip", j.tally.textContent = "0", j.photo.appendChild(j.tally));
  }
  function me(y, A, j, H, se, we) {
    const Me = En.get(y);
    j.length && ie(y, j.length), y.classList.remove("dealt"), Me.frames = d ? j : [], Me.w = H, Me.h = se, !d && j.length && Me.deck.show(j, H, se, g, He(A), we && !te ? null : () => Ge(Number(y.dataset.index)));
    for (const Ue of Me.cards)
      Ue.hidden || (Ue.hidden = !0, Ue.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(A.n));
  }
  function Ve(y, A) {
    const j = Bi(g, y.frames.length, y.w, y.h);
    y.frames.forEach((H, se) => {
      const we = y.cards[se];
      we.dataset.id = String(H.id), we.className = A ? "print" : "print prompt", we.style.setProperty("--rest", je(j[se].rest)), we.style.setProperty("--open", je(j[se].open)), we.hidden = !1, we.firstChild.src = uc(H.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), Ke = /* @__PURE__ */ new Map();
  let Ce = 0;
  const Qe = (y, A) => a.sharp && !$e.has(y.s) && F1(y, A.w, A.h, devicePixelRatio);
  function Ee(y = ye(), A = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && te >= Co) return;
    const j = d ? 0 : Math.min(A, te * iu) * (ue ? -1 : 1), H = [];
    for (const [se, we] of l) {
      const Me = En.get(we), Ue = r[se];
      if (!Me.edge && !Qe(Ue, Me)) continue;
      const st = Me.y + Me.h / 2 - y - A / 2, nt = Math.abs(st - j) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > A * 2 ? (Ie(Me), Ze(we)) : ns(Ct) > Me.edge && nt < A && H.push({ el: we, item: Ue, away: nt, long: Ct });
    }
    H.sort((se, we) => se.away - we.away);
    for (const { el: se, item: we, long: Me } of H.slice(0, Eb - Ce)) Je(se, we.s, Me);
  }
  async function Je(y, A, j) {
    const H = En.get(y), se = new Image();
    yt(H), H.coming = se;
    const we = new Promise((Me, Ue) => H.halt = Ue);
    H.edge = ns(j), se.alt = "", se.draggable = !1, se.src = Jo(A, j), Ce++;
    try {
      const Me = se.decode().catch((Ue) => {
        if (H.coming !== se || gn || H.edge === ns(1 / 0)) throw Ue;
        return H.edge = ns(1 / 0), se.src = Jo(A), se.decode();
      });
      await Promise.race([Me, we]), H.coming === se && ot(H, A, se);
    } catch {
      H.coming === se && (H.coming = null, H.sharp || (H.edge = 0, $e.add(A)));
    }
    Ze(y), Ce--, Ee(Ae.top, Ae.vh);
  }
  function ot(y, A, j) {
    y.sharp?.remove(), y.sharp = j, y.coming = null, y.img.after(j), Ke.delete(A), Ke.set(A, { img: j, edge: y.edge }), Ke.size > Tb && Ke.delete(Ke.keys().next().value);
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
    const H = !A.sharp && y.classList.contains("backed") && d?.clear(j.s) && Qe(j, A);
    y.classList.toggle("loaded", !H);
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
      const wa = s[sn], _a = (wa.top + wa.height / 2 - we) * se;
      nt.push({ row: wa, away: _a < 0 ? -_a * 2 : _a });
    }
    nt.sort((sn, wa) => sn.away - wa.away);
    const Ct = [];
    for (const { row: sn } of nt)
      for (const { index: wa, w: _a } of wr(sn, r, G, g))
        (vi(Math.max(_a, sn.height) * devicePixelRatio) || j && Ct.length < Lb) && Ct.push(r[wa].s);
    d.want(Ct);
  }
  const je = ({ y, s: A }) => `translateY(${y.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let at = 0;
  function pt(y = ye()) {
    if (clearTimeout(at), at = 0, g === "plain" || !$ || !d) return;
    const A = window.innerHeight, j = y - A / 2, H = Gn(s, j, j + A * 2);
    if (H)
      for (let se = s[H[0]].from; se < s[H[1]].to; se++) {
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
  function ct(y, A, j, H, se, we) {
    let Me = l.get(y);
    const Ue = r[y];
    if (_t.delete(y)) {
      const st = En.get(Me);
      st.w = H, st.h = se, st.deck?.resize(H, se), Me.classList.contains("loaded") || u.push(y);
    }
    if (!Me) {
      const st = oo(g, Ue);
      Me = We(st.length > 0), Me.dataset.index = String(y);
      const nt = En.get(Me).img;
      me(Me, Ue, st, H, se, we), nt.fetchPriority = we ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = Es(Ue.s), nt.complete && nt.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ue.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const sn = Qe(Ue, En.get(Me)) ? Ke.get(Ue.s) : null;
      sn && !sn.img.isConnected && sn.edge >= ns(Math.max(H, se) * devicePixelRatio) && (En.get(Me).edge = sn.edge, ot(En.get(Me), Ue.s, sn.img)), Ct || u.push(y), a.fill && a.fill(Me, Ue), xt(Me), Me.isConnected || t.appendChild(Me), l.set(y, Me);
    }
    En.get(Me).y = j, Me.style.width = H + "px", Me.style.height = se + "px", Me.style.transform = "translate(" + A + "px," + j + "px)";
  }
  function xt(y) {
    En.get(y).deck?.wash(y.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Le(y, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (En.get(y).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ut() {
    oe = 0;
    const y = performance.now() + yb, A = [];
    for (const H of u) {
      const se = l.get(H);
      se && !se.classList.contains("loaded") && A.push(H);
    }
    A.sort((H, se) => Number(lt.has(se)) - Number(lt.has(H)));
    let j = 0;
    for (; j < A.length && performance.now() < y; ) {
      const H = A[j++];
      Le(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of A.slice(j)) u.push(H);
    u.length && (oe = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), Mt = [];
  let vt = "";
  function J(y, A) {
    const j = o.length ? Gn(o, y - A, y + A * 2) : null, H = j ? j.join() : "";
    if (H !== vt) {
      vt = H;
      for (const [se, we] of mt)
        j && se >= j[0] && se <= j[1] || (mt.delete(se), we.remove(), Mt.push(we));
      for (let se = j?.[0] ?? 0; j && se <= j[1]; se++) {
        if (mt.has(se)) continue;
        const we = o[se], Me = Mt.pop() ?? a.makeHead();
        Me.dataset.head = String(se), xe(Me, we), t.appendChild(Me), mt.set(se, Me);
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
    const H = j ? 1 / 0 : performance.now() + _b, se = s[y[0]].from, we = s[y[1]].to, Me = [];
    for (const on of l.keys()) (on < se || on >= we) && Me.push(on);
    const Ue = [];
    for (let on = y[0]; on <= y[1]; on++) Ue.push(on);
    const st = window.innerHeight, nt = (on) => on.top < A + st && on.top + on.height > A, Ct = (on) => nt(on) ? 0 : on.top < A === ue ? 1 : 2;
    Ue.sort((on, Fn) => Ct(s[on]) - Ct(s[Fn]) || (ue ? Fn - on : on - Fn)), lt.clear();
    for (const on of Ue) {
      if (!nt(s[on])) break;
      for (let Fn = s[on].from; Fn < s[on].to; Fn++) lt.add(Fn);
    }
    let sn = !1, wa = 0;
    const _a = !rt(A, st);
    for (const on of Ue) {
      const Fn = s[on];
      if (!(!_t.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(_a && nt(Fn)) && H < 1 / 0 && (sn = wa++ >= wb || performance.now() > H))
          break;
        for (let Gs = Fn.from; Gs < Fn.to && Me.length; Gs++) {
          const Xs = Me.pop();
          Q(Xs, l.get(Xs), !0);
        }
        Nt(Fn, nt(Fn));
      }
    }
    for (const on of c) on.remove();
    for (i.push(...c.splice(0)); Me.length && !(sn ||= performance.now() > H); ) {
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
    const A = window.innerHeight, j = window.scrollY, H = j - t.offsetTop, se = performance.now();
    if (Ae = { top: H, vh: A }, j !== Rt) {
      ue = j > 0 && j < Rt;
      const nt = Math.max(1, se - le);
      te += (Math.abs(j - Rt) / nt - te) * (1 - Math.exp(-nt / kb)), Rt = ee = j, le = se;
    } else se - le >= Lo && (te = 0);
    d?.paint({
      rows: s,
      items: r,
      width: G,
      look: g,
      top: H,
      upward: ue,
      vh: A,
      whole: T,
      between: (nt, Ct) => Gn(s, nt, Ct)
    }), Te(H, A), J(H, A);
    const we = rt(H, A), Me = we ? ru : ue ? jl : su, Ue = we ? ru : ue ? su : jl, st = Gn(s, H - A * Me, H + A * (1 + Ue));
    if (st) {
      if (j !== wt && (wt = j, Sn = ue ? Math.max(0, s[st[0]].from - mb) : s[st[0]].from), clearTimeout(Ne), !y && te >= Co && we) {
        clearTimeout(at), Ne = setTimeout(Pt, Lo);
        return;
      }
      te && Pe(st, A), gt(st, H, y), ke(st, A), te || Pe(st, A), De(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function ke(y, A) {
    if (d || !a.readAhead || te < Co) return;
    const j = ue ? -1 : 1, H = Math.min(te * Ab, A * Rb), se = s[ue ? y[0] : y[1]];
    for (let we = (ue ? y[0] : y[1]) + j; s[we] && !(Math.abs(s[we].top - se.top) > H); we += j)
      for (let Me = s[we].from; Me < s[we].to; Me++) {
        const { s: Ue } = r[Me];
        if (kt.has(Ue)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Es(Ue), kt.set(Ue, st);
      }
    for (const [we, Me] of kt) {
      if (kt.size <= Pb) break;
      Me.complete || Me.removeAttribute("src"), kt.delete(we);
    }
  }
  let Oe = -1;
  function Ge(y) {
    const A = y - y % ks;
    return r.slice(A, A + ks).flatMap((j) => oo(g, j).map(({ s: H }) => H));
  }
  function Pe(y, A) {
    if (d || !a.readAhead || g === "plain") return;
    const j = ue ? y[0] : y[1];
    if (j === Oe) return;
    Oe = j;
    const H = (nt) => {
      const [Ct, sn] = Gn(s, Ae.top - A * nt, Ae.top + A * (1 + nt)) ?? y;
      return [Math.floor(s[Ct].from / ks), Math.ceil(s[sn].to / ks)];
    }, [se, we] = H(zb), Me = H(Ob), Ue = Math.floor(s[j].from / ks), st = [];
    for (let nt = se; nt < we; nt++) {
      const Ct = (nt - Ue) * (ue ? -1 : 1);
      st.push({ k: nt, away: Ct < 0 ? -Ct * 2 : Ct, close: nt >= Me[0] && nt < Me[1] });
    }
    st.sort((nt, Ct) => nt.away - Ct.away), st.length = Math.min(st.length, Cb), w.ahead(st.map(({ k: nt, close: Ct }) => ({ list: Ge(nt * ks), close: Ct })), te > 0);
  }
  function rt(y, A) {
    const j = d && Gn(s, y, y + A);
    if (!j) return !1;
    const H = s[j[0]].from, se = s[j[1]].to;
    let we = 0;
    for (let Me = H; Me < se; Me++) d.has(r[Me].s) || we++;
    return we <= (se - H) * 0.1;
  }
  function it(y = ye()) {
    return G <= 0 || !$ ? !1 : T - (y + window.innerHeight) < nu;
  }
  function tt() {
    return a.readAhead && $ && G > 0 && !Z() && r.length < gb;
  }
  function bt() {
    tt() ? ht(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let y = 0; y < au; y++) tn();
  }
  let Ft = Promise.resolve();
  function ht(y = !1) {
    return W || Z() || ne || (W = !0, Ft = Jn(y)), Ft;
  }
  function At(y) {
    typeof y.stacks == "number" ? (C = y.stacks, L = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (C = y.total);
  }
  function Ht(y, A) {
    z === null && (_ = y.parts ?? null), fe(y.photos), z = y.next, B = z === null, At(y), Se(Z()), d?.spoil(), Pt(), d?.load(), ce({ loading: !A, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E });
  }
  async function Wt() {
    const y = U, A = Y;
    let j = !1;
    ce({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (y !== U) return;
      const se = [];
      qo(se, H.photos, 0, G, H.next === null, g, A.order, A.beside, D);
      const we = se.findIndex((Ue) => Ue.top > window.innerHeight - t.offsetTop), Me = H.photos.slice(0, se[we < 0 ? se.length - 1 : we]?.to ?? 0);
      if (await kn(Me, A.pictures), y !== U) return;
      _n(A.order, A.beside), Ht(H, !1);
    } catch (H) {
      if (j = !0, y !== U) return;
      _n(A.order, A.beside), ce({ error: String(H) });
    } finally {
      y === U && (W = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E }), !j && !Z() && it() ? ht() : j || bt());
    }
  }
  function kn(y, A) {
    const j = y.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const se = new Image();
      return A.push(se), se.fetchPriority = "high", se.src = Es(H), se.decode().catch(() => {
      });
    });
    return d || j.push(w.ready(y.flatMap((H) => oo(g, H).map(({ s: se }) => se)))), Promise.race([Promise.all(j), new Promise((H) => setTimeout(H, pb))]);
  }
  function _n(y, A) {
    Y = null, Sa(), S = y, R = A;
    for (const [j, H] of Array.from(l)) Q(j, H);
    w.ahead([]), Oe = -1, r.length = 0, p.length = 0, x = 0, _ = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, v = 0, T = 0, bn = ma = null, z = null, C = null, L = null, E = null, B = !1, t.style.height = "0px", d?.spoil(), ee = 0, $ && window.scrollTo(0, 0);
  }
  async function Jn(y) {
    const A = U;
    let j = !1;
    ce({ loading: !y, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E });
    try {
      do {
        const H = await a.fetchPage(z);
        if (A !== U) return;
        Ht(H, y);
      } while (!Z() && it());
    } catch (H) {
      j = !0, A === U && ce({ error: String(H) });
    } finally {
      A === U && (W = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E }), j || bt());
    }
  }
  function In() {
    p.length && (da(), x = Wn(p[0]), fe(p.splice(0)), Se(Z()), d?.spoil(), Pt(), ce({ count: r.length, exhausted: Z() }), it() ? ht() : bt());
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
    const A = /* @__PURE__ */ new Set(), j = ({ s: we }) => !A.has(we) && !d.asked(we), H = (we) => j(we) ? we.s : null, se = (we) => oo(g, we).find(j)?.s;
    for (const we of [H, se])
      for (let Me; A.size < y && (Me = Wa(we)); ) A.add(Me);
    return [...A];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Zt >= au) return;
    Zt++;
    let y = 0;
    for (let A; $ && !W && y < 3 && (A = un()) !== null; ) {
      Jt.add(A);
      try {
        await (await fetch(Es(A), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, Jt.delete(A), await new Promise((j) => setTimeout(j, 1e3));
      }
    }
    Zt--;
  }
  let ta = 0;
  function na() {
    $ && (ee = window.scrollY, !ta && (ta = requestAnimationFrame(() => {
      ta = 0;
      const y = ye();
      Pt(), nn && qe(), it(y) && ht();
    })));
  }
  let bn = null;
  function ca() {
    const y = Gn(s, ye(), ye() + window.innerHeight), A = [];
    if (y)
      for (const j of s.slice(y[0], y[1] + 1))
        for (let H = j.from; H < j.to; H++)
          A.push({ id: r[H].id, at: H, offset: j.top - ye() });
    return A;
  }
  function ar() {
    if (bn?.y === window.scrollY) return [bn.anchor];
    const y = ca(), A = y.filter((j) => j.offset >= t.offsetTop);
    return A.length ? A : y;
  }
  function Kn(y, A = null) {
    Sa(), ma = pe = null;
    const j = A ?? ca(), H = !d && !y && g === k;
    k = g;
    for (const [Ue, st] of Array.from(l))
      H && !st.classList.contains("backed") ? _t.add(Ue) : Q(Ue, st);
    s.length = 0, Be(), u.length = 0, v = 0, T = 0, d?.spoil();
    const se = j.find((Ue) => Ue.offset >= t.offsetTop) ?? j[0];
    let we = bn && bn.y === window.scrollY ? bn.anchor : se;
    if (y) {
      y();
      const Ue = new Map(r.flatMap((nt, Ct) => (nt.m ?? [nt]).map((sn) => [sn.id, Ct]))), st = j.filter((nt) => Ue.has(nt.id)).map((nt) => ({ ...nt, at: Ue.get(nt.id), by: Math.abs(Ue.get(nt.id) - nt.at) }));
      we = st.reduce((nt, Ct) => Ct.by < nt.by ? Ct : nt, st[0]);
    }
    Se(Z());
    const Me = we && s.find((Ue) => Ue.to > we.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + t.offsetTop - we.offset), bn = { anchor: we, y: window.scrollY }) : bn = null, Pt(!0);
    for (const Ue of _t) Q(Ue, l.get(Ue));
    a.laid?.(), it() && ht();
  }
  let Fe = null, ma = null;
  const jr = () => $ && d !== null && rt(ye(), window.innerHeight);
  function Fr(y, A) {
    const j = y.rows.find((H) => H.to > A.at) ?? y.rows[y.rows.length - 1];
    return y.middle = A.at < 0 ? 0 : j.top + j.height / 2, y;
  }
  function kr(y) {
    const A = -rr(y), j = Gn(y.rows, A, A + window.innerHeight) ?? [0, 0], { from: H } = y.rows[j[0]], { to: se } = y.rows[j[1]];
    return (we) => fb(ua(we).rows, H, se);
  }
  function ua(y) {
    let A = Fe.views.get(y);
    if (A) return A;
    A = y === Fe.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= qo(A.rows, r, 0, G, Z(), g, S, R, y);
    const j = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: y, items: r, width: G, look: g, whole: j.top + j.height + On }), Fe.views.set(y, Fr(A, Fe.anchor)), A;
  }
  function Br() {
    const y = window.scrollY;
    if (!Fe && ma?.y === y) return ma.anchor;
    if (y <= 0) return { at: -1, y: t.offsetTop };
    const A = (t.offsetTop + window.innerHeight) / 2, [j] = Gn(s, ye() + A, ye() + A), H = (we) => Math.abs(we.x + we.w / 2 - G / 2), { index: se } = wr(s[j], r, G, g).reduce((we, Me) => H(Me) < H(we) ? Me : we);
    return { at: se, y: s[j].top + s[j].height / 2 - ye() };
  }
  function Sr(y) {
    const A = performance.now();
    if (!Fe) {
      const j = Br(), H = t.offsetTop;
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
        head: H,
        foot: document.documentElement.scrollHeight - H - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Fe.a = ua(D), clearTimeout(Ne), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    Fe.dragged = A - Fe.since < lu, Fe.since = A, O = y, D = zs(y);
  }
  const rr = (y) => ub({
    middle: y.middle,
    y: Fe.anchor.y,
    whole: y.whole,
    head: Fe.head,
    foot: Z() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(y) {
    const A = Fe.dragged && y - Fe.since < lu;
    let j = A ? O : D;
    if (Fe.b && !A) {
      const { a: { size: H }, b: { size: se } } = Fe;
      if (j > Math.min(H, se) && j < Math.max(H, se)) {
        const we = kr(Fe.a);
        j = eu(we(D), we(H), we(se)) < 0.5 ? H : se;
      }
    }
    for (Object.assign(Fe, ib(Fe, j, Math.min(40, y - Fe.then), A), { then: y }); ; ) {
      if (!Fe.b) {
        const { size: se, a: we } = Fe;
        if (se === we.size) return 0;
        const Me = se > we.size ? Math.max(se, j) : Math.min(se, j), Ue = $c(we.size, Me, A ? kr(we) : null);
        if (Ue === null) return 0;
        Fe.b = ua(Ue);
      }
      const H = eu(Fe.size, Fe.a.size, Fe.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (Fe.a = Fe.b), Fe.b = null;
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
    const H = ms(y), { a: se } = Fe, we = Fe.b ?? se, Me = [se, we].map(rr), Ue = (Ct) => Ct?.a === se && Ct.b === we && Ct.spans.every(([sn, wa], _a) => -Me[_a] >= sn && A - Me[_a] <= wa);
    Ue(Fe.near) ? Fe.b && Wr(A) : (Fe.near = Ue(Fe.ahead) ? Fe.ahead : qr(se, we, A), Fe.ahead = null, sr(Fe.near, A), Ys());
    const { near: st } = Fe, nt = j - Fe.head;
    t.classList.add("zooming"), d.glide(st, Me.map((Ct, sn) => Ct + st.down[sn]), H, { width: G, top: nt, vh: A }), Ua(Me, H, nt), !Fe.b && Fe.size === D && y - Fe.since > Mb ? Yr() : Fe.frame = requestAnimationFrame(Hr);
  }
  function qr(y, A, j) {
    const H = j * 0.4, se = [y, A].map(rr).map((Ue) => [-Ue - H, j - Ue + H]), we = db(y, A, se[0], se[1]), Me = Ur(A, 1, we);
    return y !== A && Me.push(...Ur(y, 0, we)), { a: y, b: A, near: we, items: r, look: g, down: se.map(([Ue]) => Ue), spans: se, signs: Me };
  }
  function sr(y, A) {
    const [{ down: j }, H] = [y, A / 2 + A * 0.4], se = [];
    for (const { index: we, a: Me, b: Ue } of y.near)
      vi(Math.max(Me.w, Me.h, Ue.w, Ue.h) * devicePixelRatio) && se.push({ s: r[we].s, away: Math.abs(Ue.y + Ue.h / 2 - j[1] - H) });
    pe = null, d.want(se.sort((we, Me) => we.away - Me.away).map(({ s: we }) => we));
  }
  function Wr(y) {
    if (Fe.ahead) return;
    const { a: A, b: j } = Fe, H = j.size > A.size ? 1 / 0 : 0;
    let se = !1;
    const we = kr(j), Me = $c(j.size, H, (Ue) => Fe.views.has(Ue) ? we(Ue) : se ? H : (se = !0, we(Ue)));
    Me !== null && !se && (Fe.ahead = qr(j, ua(Me), y));
  }
  function Ys() {
    for (const { el: y } of Fe.signs) y.remove();
    Fe.signs = Fe.near.signs, t.append(...Fe.signs.map(({ el: y }) => y));
  }
  function Ur(y, A, j) {
    const H = /* @__PURE__ */ new Map();
    for (const st of j)
      (A ? st.only >= 0 : st.only < 0) && H.set(st.index, st);
    const se = [];
    if (!H.size) return se;
    const we = Math.max(...H.keys()), Me = Math.min(...H.keys()), Ue = y.rows.filter((st) => st.to > Me && st.from <= we);
    for (const st of Ue.flatMap((nt) => Rl(nt, r, G, g))) {
      const nt = H.get(st.at);
      if (!nt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), xe(Ct, st);
      const sn = A ? nt.b : nt.a;
      st.part && (Ct.style.width = st.w + "px"), se.push({ el: Ct, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return se;
  }
  function Ua(y, A, j) {
    for (const { el: H, box: se, right: we, down: Me } of Fe.signs) {
      const Ue = se.a.top + y[0], st = se.a.x + (se.b.x - se.a.x) * A + we, nt = Ue + (se.b.top + y[1] - Ue) * A + Me + j;
      H.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", se.only && (H.style.opacity = cb(se.only, A).toFixed(3));
    }
  }
  function Sa() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: y } of Fe.signs) y.remove();
      Fe = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: y, anchor: A } = Fe, j = Math.round(Fe.head - rr(y));
    if (Sa(), y.rows !== s) {
      for (const [H, se] of Array.from(l)) Q(H, se);
      Be(), u.length = 0, s.length = 0;
      for (const H of y.rows) {
        s.push(H);
        for (const se of Rl(H, r, G, g)) o.push(se);
      }
      v = y.packed, T = y.whole, Se(Z());
    }
    if (bn = null, !$) {
      ee = j;
      return;
    }
    window.scrollY !== j && window.scrollTo(0, j), Rt = ee = window.scrollY, le = performance.now(), te = 0, ma = { anchor: A, y: window.scrollY }, Pt(), a.laid?.(), it() && ht();
  }
  function da() {
    Fe && (Fe.a = ua(D), Yr());
  }
  async function Mr() {
    const y = ++U;
    W = !0, ce({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Ue = Gn(s, ye(), ye() + window.innerHeight * (1 + jl));
      return Ue ? s[Ue[1]].to : 0;
    }, j = [], H = /* @__PURE__ */ new Map(), se = () => {
      if (!ne || window.scrollY <= 0) return j.length >= A();
      const Ue = ar(), st = Ue.filter((nt) => H.has(nt.id)).map((nt) => H.get(nt.id));
      return st.length * 2 > Ue.length && j.length >= Math.max(...st) + 2 * ca().length;
    };
    let we = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(we);
        if (y !== U) return;
        we === null && (_ = st.parts ?? null);
        for (const nt of st.photos) {
          if (ne) for (const Ct of nt.m ?? [nt]) H.set(Ct.id, j.length);
          j.push(nt);
        }
        we = st.next, At(st);
      } while (we !== null && !se());
      const Ue = ne ? ar() : null;
      ne = !1, W = !1, z = we, B = we === null, Kn(() => {
        r.length = 0, p.length = 0, fe(j);
      }, Ue);
    } catch (Ue) {
      Me = !0, y === U && ce({ error: String(Ue) });
    } finally {
      y === U && (Me && (W = !1), ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E }), Me || bt());
    }
  }
  function Kr() {
    if (!$) return;
    const y = t.clientWidth;
    y === G || y <= 0 || (G = y, Kn());
  }
  let Gr = !1, nn = null, Na = 0, Zn = null, Ya = !1;
  function ae(y, A) {
    const j = t.getBoundingClientRect();
    return { x: y - j.left, y: A - j.top };
  }
  function ze(y) {
    Zn || (Zn = document.createElement("div"), Zn.className = "marquee", t.appendChild(Zn)), Zn.hidden = !1, Zn.style.width = y.right - y.left + "px", Zn.style.height = y.bottom - y.top + "px", Zn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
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
    ze(j), a.sweepMove(Pl(s, r, G, j, g).map((H) => r[H]));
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
  t.addEventListener("pointerdown", Et);
  function dn(y) {
    const A = y.target.closest(".tile");
    if (A || !d) return A;
    const { x: j, y: H } = ae(y.clientX, y.clientY), [se] = Pl(s, r, G, { left: j, top: H, right: j, bottom: H }, g);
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
    if (!j || !t.contains(j)) return;
    const H = Number(j.dataset.index), se = r[H];
    se && a.activate && a.activate(se, y, j, H);
  }
  t.addEventListener("click", Dn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function fa(y) {
    const A = En.get(y.target.closest(".tile"));
    for (const H of A?.cards ?? []) H.classList.remove("prompt");
    const j = y.type === "pointerover" && y.pointerType === "mouse" && !Xr.matches ? A?.deck : null;
    j !== or && (or?.open(!1), j?.open(!0), or = j);
  }
  t.addEventListener("pointerover", fa), t.addEventListener("pointerleave", fa);
  const vn = new MutationObserver(w.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function xn(y) {
    const A = a.menu && dn(y);
    if (!A) return;
    const j = Number(A.dataset.index);
    r[j] && a.menu(r[j], y, A, j);
  }
  t.addEventListener("contextmenu", xn), window.addEventListener("scroll", na, { passive: !0 });
  let jn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Kr, 100);
  });
  lr.observe(t);
  const Vr = new IntersectionObserver(
    (y) => {
      $ && y.some((A) => A.isIntersecting) && ht();
    },
    { rootMargin: "0px 0px " + nu + "px 0px" }
  );
  Vr.observe(n);
  let Ks = 3, Er = 0;
  function Ma() {
    !a.readAhead || a.sparing || Ks-- <= 0 || (pe = null, d = Z_(t, {
      next: (y) => $ ? en(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Bt,
      lost: () => {
        d = null, Sa(), Kn(), bt(), Er = setTimeout(() => {
          Ma(), bt();
        }, bb);
      }
    }));
  }
  return G = t.clientWidth, ht(), Ma(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, A = !1) {
      U++, ne = !1;
      for (const j of Y?.pictures ?? []) j.complete || j.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: y, beside: A, pictures: [] }, W = !0, Ft = Wt();
        return;
      }
      W = !1, _n(y, A), Pt(), ht();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const A = typeof y == "number" ? y : null;
      A !== C && (C = A, he(), ce({ total: C }));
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
    setLook(y, A = O, j = S, H = R) {
      Y && (Object.assign(Y, { order: j, beside: H }), [j, H] = [S, R]);
      const se = y === g && j === S && H === R;
      if (!(se && A === O)) {
        if (se && (Fe || jr())) {
          Sr(A);
          return;
        }
        g = y, O = A, D = zs(A), S = j, R = H, G = t.clientWidth, Kn(), bt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== $ && ($ = y, da(), clearTimeout(at), y && (window.scrollTo(0, ee), Kr(), Pt(!0), q ? this.refresh() : it() ? ht() : bt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !$, q ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ft = Mr(), Ft);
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
      const A = (H) => H.id === y || H.m?.some((se) => se.id === y);
      let j = 0;
      for (; ; ) {
        for (; j < r.length; j++) if (A(r[j])) return j;
        if (p.length) {
          In();
          continue;
        }
        if (B) return -1;
        const H = r.length;
        if (await ht(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      Fe && (da(), Pt(!0));
      const A = l.get(y);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Sb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (da(); y >= v && !Z(); ) {
        const se = v;
        if (await ht(), v === se) break;
      }
      const A = s.find((se) => se.to > y);
      if (!A) return null;
      const j = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + A.top - j)), Pt(!0);
      const H = l.get(y);
      return H ? { item: r[y], tile: H } : null;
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
      let H = y;
      for (; !ci(r, H, S); ) H--;
      for (; ; ) {
        const se = et(H), we = r.length;
        if (Z() || H + se.length < we - Fi) return { from: H, day: j, items: se };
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
      U++, $ = !1, t.removeEventListener("click", Dn), t.removeEventListener("pointerover", fa), t.removeEventListener("pointerleave", fa), vn.disconnect(), w.destroy(), t.removeEventListener("contextmenu", xn), clearTimeout(at), t.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", na), lr.disconnect(), Vr.disconnect(), clearTimeout(jn), clearTimeout(Ne), clearTimeout(Er), cancelAnimationFrame(Tt), cancelAnimationFrame(oe), Sa(), d?.destroy(), cancelAnimationFrame(Na), Zn?.remove();
    }
  };
}
var jb = /* @__PURE__ */ M("<small> </small>"), Fb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Bb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function du(t, n) {
  Dt(n, !0);
  let a = re(n, "key", 3, ""), r = re(n, "grouped", 3, ""), s = re(n, "total", 3, null), o = re(n, "triage", 3, !1), l = re(n, "look", 3, "plain"), i = re(n, "tall", 3, Us), c = re(n, "active", 3, !0), u = re(n, "dated", 3, null), d = re(n, "dates", 3, "above"), w = re(n, "excludedDirs", 19, () => []), v = re(n, "selecting", 3, !1), p = re(n, "selectedKeys", 19, () => []), x = re(n, "onActivate", 3, () => {
  }), _ = re(n, "onMenu", 3, null), g = re(n, "onDay", 3, () => {
  }), k = re(n, "onOverride", 3, async () => null), S = re(n, "onExcludeFolder", 3, () => {
  }), R = re(n, "onState", 3, () => {
  }), O = re(n, "onSweepStart", 3, () => {
  }), D = re(n, "onSweepMove", 3, () => {
  }), T = re(n, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(null), E = null, B = "", W = "";
  const G = /* @__PURE__ */ F(() => new Set(p())), U = { null: "exclude", exclude: "include", include: "clear" };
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
      const _t = Rd(xe.p ?? ""), lt = _t !== "" && Di(w(), _t);
      et.hidden = _t === "", et.disabled = lt, et.dataset.state = lt ? "exclude" : "none", et.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const wt = J.querySelector(".chip");
    wt && (wt.dataset.state = xe.o || "none", wt.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", wt.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ee = /* @__PURE__ */ F(() => d() === "off" ? null : u()), ue = /* @__PURE__ */ F(() => d() === "beside"), q = k_();
  let Y = !0, ne = !1;
  function Z() {
    if (Y && e(z).clientWidth > 0) {
      const J = zs(i());
      q.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ne, e(ee), e(ue), J), Y = !1;
    }
    return q;
  }
  const fe = (J) => c() ? Z().dayAt(J) : void 0;
  let Se = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ve() {
    Y = !0, e(ee) && requestIdleCallback(() => {
      e(z) && e(ee) && m(Se, Z() && ne ? q.months() : []);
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
    if (J.key === "Enter" || J.key === " " && v()) {
      J.preventDefault(), J.repeat || x()(E.at(Be).item, xe, Be, J.shiftKey);
      return;
    }
    const et = Z().step(Be, J.key, window.innerHeight - e(z).offsetTop, he);
    et && (J.preventDefault(), he = et.goal, et.at !== Be && We(et.at));
  }
  async function We(J) {
    Q(J), E.at(J).tile || await E.walkTo(J), E.focus(J);
  }
  function Q(J) {
    const { top: xe, height: Be, lead: et } = q.rowOf(J), wt = xe - et, _t = Be + et, lt = v() ? 78 : 14, Tt = wt + _t + e(z).offsetTop + lt - window.innerHeight;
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
    Ne.title = v() || !xe ? "" : `See only ${Nt}`;
    const Pt = v() ? Tt.filter((ke) => e(G).has(al(ke))).length : 0, kt = Pt ? Pt === Tt.length ? "all" : "some" : "none";
    gt.dataset.state = kt, gt.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", gt.setAttribute("aria-label", `Select the whole day, ${Nt}`), gt.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  wn(() => (E = Db(e(z), e(C), {
    fetchPage: (J) => n.fetchPage(J),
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
      m(Qe, J, !0), m(Ee, xe ?? []);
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
    sweepStart: (J, xe) => O()(J, xe),
    sweepMove: (J) => D()(J),
    sweepEnd: () => T()(),
    activate: async (J, xe, Be, et) => {
      if (xe.target.closest(".dirchip")) {
        S()(J);
        return;
      }
      if (!xe.target.closest(".chip")) {
        x()(J, Be, et, xe.shiftKey);
        return;
      }
      const wt = U[J.o ?? "null"];
      J.o = await k()(J, wt), $(Be, J);
    }
  }), B = a(), W = r(), E.setSweeping(v()), E.setActive(c()), o() || me(), () => E?.destroy())), zt(() => {
    E?.setSweeping(v());
  }), zt(() => {
    const J = a(), xe = r(), Be = s(), et = c(), wt = l(), _t = i(), lt = e(ee), Tt = e(ue);
    E && (E.setActive(et), et && (Y = !0, J !== B ? (B = J, m(Se, []), E.setLook(wt, _t), E.reset(lt, Tt)) : (E.setLook(wt, _t, lt, Tt), xe !== W && E.regroup()), W = xe, Be !== null && E.setTotal(Be)));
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
    const J = w().join(`
`);
    !E || J === Rt || (Rt = J, E.refill());
  });
  let le = null, te = !1;
  zt(() => {
    const J = p(), xe = v();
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
  }, De = Bb();
  Ot("resize", mn, () => Y = !0);
  var ct = Xe(De);
  {
    var xt = (J) => {
      {
        let xe = /* @__PURE__ */ F(() => !c());
        R_(J, {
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
  var He = h(ct, 2);
  Yn(He, (J) => m(L, J), () => e(L));
  var Le = h(He, 2);
  let ut;
  var mt = f(Le);
  Yn(mt, (J) => m(C, J), () => e(C)), Yn(Le, (J) => m(z, J), () => e(z));
  var Mt = h(Le, 2);
  {
    var vt = (J) => {
      const xe = /* @__PURE__ */ F(() => e(Ee).find((kt) => kt.t === e(Qe))), Be = /* @__PURE__ */ F(() => e(Ee).filter((kt) => kt.t > e(Qe)));
      var et = Fb(), wt = f(et), _t = f(wt), lt = h(_t), Tt = f(lt), Ne = h(wt, 2), gt = f(Ne), Nt = h(Ne, 2);
      {
        var Pt = (kt) => {
          var ke = jb(), Oe = f(ke);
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
    ge(He, "hidden", !c()), ut = Ye(Le, 1, "canvas", null, ut, { selecting: v() }), ge(Le, "hidden", !c());
  }), b(t, De), jt(Ae);
}
qt(["click"]);
const ff = "photos.stack", fu = { on: !0, level: null };
function Hb(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...fu };
  }
  return n === null || typeof n != "object" ? { ...fu } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function qb() {
  return Hb(localStorage.getItem(ff));
}
function vu({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(ff, JSON.stringify(a)), a;
}
function Wb(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function Fl(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Ub = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Yb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Kb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Gb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Xb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Vb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Jb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Zb = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Qb = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function $b(t, n) {
  Dt(n, !0);
  let a = re(n, "rows", 19, () => []), r = re(n, "rules", 19, () => []), s = re(n, "root", 3, null), o = re(n, "picked", 3, null), l = re(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ F(() => n.screen.rule !== !1);
  function c(x) {
    const _ = n.screen.id === 0 && r().find((g) => g.predicate === x.key)?.term;
    return _ ? $o(_) : n.screen.label ? n.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(a().map((x) => [
    x.key,
    n.screen.rule === !1 ? null : Pd(r(), n.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var w = $n(), v = Xe(w);
  {
    var p = (x) => {
      var _ = Qb(), g = f(_), k = f(g), S = f(k);
      {
        var R = (L) => {
          var E = Ub();
          b(L, E);
        };
        K(S, (L) => {
          e(i) && L(R);
        });
      }
      var O = h(S), D = f(O), T = h(O, 3);
      {
        var z = (L) => {
          var E = Yb(), B = f(E);
          I(() => N(B, n.screen.heading[1])), b(L, E);
        };
        K(T, (L) => {
          n.screen.heading[1] && L(z);
        });
      }
      var C = h(g);
      St(C, 21, a, ja, (L, E, B) => {
        const W = /* @__PURE__ */ F(() => e(u).get(e(E).key));
        var G = Zb();
        let U;
        var oe = f(G);
        {
          var ce = (Q) => {
            const _e = /* @__PURE__ */ F(() => l().has(e(E).key));
            var ie = Gb(), me = f(ie);
            let Ve;
            var $e = f(me);
            {
              var Ke = (Ce) => {
                var Qe = Kb();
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
              Ce.stopPropagation(), n.oncheck(e(E), B, Ce.shiftKey);
            }), b(Q, ie);
          };
          K(oe, (Q) => {
            e(i) && Q(ce);
          });
        }
        var $ = h(oe), ee = f($), ue = f(ee);
        {
          var q = (Q) => {
            var _e = Xb(), ie = f(_e);
            I(() => {
              ge(_e, "aria-label", d[e(W)]), ge(ie, "d", e(W) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), b(Q, _e);
          };
          K(ue, (Q) => {
            e(W) && Q(q);
          });
        }
        var Y = h(ee, 2);
        {
          var ne = (Q) => {
            var _e = Vb(), ie = f(_e);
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
            n.screen.sheet !== !1 ? Q(ne) : Q(Z, -1);
          });
        }
        var fe = h($), Se = f(fe), ve = h(fe), he = f(ve), ye = h(ve);
        {
          var We = (Q) => {
            var _e = Jb(), ie = f(_e);
            I(() => N(ie, e(E).detail ?? "")), b(Q, _e);
          };
          K(ye, (Q) => {
            n.screen.heading[1] && Q(We);
          });
        }
        I(
          (Q, _e) => {
            U = Ye(G, 1, "svelte-1v3p82v", null, U, {
              picked: o() === e(E).key,
              clickable: n.screen.sheet !== !1
            }), Ye(ee, 1, `mark ${e(W) ?? "" ?? ""}`, "svelte-1v3p82v"), ge(ee, "title", d[e(W)] ?? ""), N(Se, Q), N(he, _e);
          },
          [() => ft(e(E).paths), () => ea(e(E).bytes)]
        ), X("click", G, () => n.onpick(e(E))), b(L, G);
      }), I(() => N(D, n.screen.heading[0] ?? "")), b(x, _);
    };
    K(v, (x) => {
      a().length && x(p);
    });
  }
  b(t, w), jt();
}
qt(["click"]);
var ey = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ty = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), ny = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), ay = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function hu(t, n) {
  Dt(n, !0);
  let a = re(n, "error", 3, !1), r = re(n, "action", 3, null), s = re(n, "onclose", 3, () => {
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
  var u = ay();
  let d;
  var w = f(u);
  {
    var v = (R) => {
      var O = ey();
      b(R, O);
    };
    K(w, (R) => {
      a() && R(v);
    });
  }
  var p = h(w, 2), x = f(p), _ = h(p, 2);
  {
    var g = (R) => {
      var O = ty(), D = f(O);
      I(() => N(D, r().label)), X("click", O, () => {
        r().run(), s()();
      }), b(R, O);
    };
    K(_, (R) => {
      r() && R(g);
    });
  }
  var k = h(_, 2);
  {
    var S = (R) => {
      var O = ny();
      X("click", O, () => s()()), b(R, O);
    };
    K(k, (R) => {
      a() && R(S);
    });
  }
  Rn(u, (R) => Pn?.(R)), I(() => {
    d = Ye(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), N(x, n.text);
  }), Ot("pointerenter", u, i), Ot("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ka(1, u, () => js, () => ({ duration: 180 })), ka(2, u, () => js, () => ({ duration: 120 })), b(t, u), jt();
}
qt(["focusin", "focusout", "click"]);
var ry = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), sy = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), oy = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), ly = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), iy = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), cy = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), uy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), dy = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), fy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), vy = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), hy = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function gy(t, n) {
  Dt(n, !0);
  let a = re(n, "version", 3, 0), r = re(n, "excludedDirs", 19, () => []), s = re(n, "picked", 3, null), o = re(n, "busy", 3, !1), l = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set()));
  async function d(k) {
    m(c, new Set(e(c)).add(k), !0);
    const S = await n.onload(k), R = new Map(e(l)), O = new Set(e(u));
    S ? (R.set(k, S), O.delete(k)) : O.add(k), m(l, R, !0), m(u, O, !0), m(c, new Set([...e(c)].filter((D) => D !== k)), !0);
  }
  function w(k) {
    if (e(i).has(k)) {
      m(i, new Set([...e(i)].filter((S) => S !== k)), !0);
      return;
    }
    m(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let v = -1;
  zt(() => {
    const k = a();
    if (k !== v) {
      v = k, e(i).has(n.root) || m(i, new Set(e(i)).add(n.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const p = /* @__PURE__ */ F(() => {
    const k = [], S = (T, z, C, L, E, B) => {
      const W = e(l).get(T), G = e(i).has(T);
      if (k.push({
        key: T,
        name: z,
        depth: C,
        paths: L,
        bytes: E,
        deeper: B,
        expanded: G,
        here: W?.here ?? null,
        truncated: !!W?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Di(r(), T)
      }), !(!G || !W))
        for (const U of W.children)
          S(U.path, U.name, C + 1, U.paths, U.bytes, U.deeper);
    }, R = e(l).get(n.root), O = R ? R.children.reduce((T, z) => T + z.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((T, z) => T + z.bytes, 0) + R.here.bytes : 0;
    return S(n.root, n.root, 0, O, D, !0), k;
  }), x = 8;
  var _ = hy(), g = h(f(_), 2);
  St(g, 17, () => e(p), (k) => k.key, (k, S) => {
    var R = vy(), O = Xe(R);
    let D;
    var T = f(O);
    let z;
    var C = h(T, 2);
    {
      var L = (ve) => {
        var he = sy(), ye = f(he);
        {
          var We = (_e) => {
            var ie = fn("…");
            b(_e, ie);
          }, Q = (_e) => {
            var ie = ry(), me = f(ie);
            I(() => ge(me, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), b(_e, ie);
          };
          K(ye, (_e) => {
            e(S).loading ? _e(We) : _e(Q, -1);
          });
        }
        I(() => {
          ge(he, "aria-expanded", e(S).expanded), ge(he, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ge(he, "title", e(S).expanded ? "Close" : "Open");
        }), X("click", he, () => w(e(S).key)), b(ve, he);
      }, E = (ve) => {
        var he = oy();
        b(ve, he);
      };
      K(C, (ve) => {
        e(S).deeper ? ve(L) : ve(E, -1);
      });
    }
    var B = h(C, 2);
    {
      var W = (ve) => {
        var he = ly(), ye = f(he);
        I(() => N(ye, e(S).key)), b(ve, he);
      }, G = (ve) => {
        var he = iy(), ye = f(he);
        I(() => {
          ge(he, "title", `Show the kept files in ${e(S).key ?? ""}`), N(ye, e(S).name);
        }), X("click", he, () => n.onpick(e(S))), b(ve, he);
      };
      K(B, (ve) => {
        e(S).depth === 0 ? ve(W) : ve(G, -1);
      });
    }
    var U = h(B, 2), oe = f(U), ce = h(U, 2), $ = f(ce), ee = h(ce, 2), ue = f(ee);
    {
      var q = (ve) => {
        var he = cy();
        I(() => {
          he.disabled = o() || e(S).excluded, ge(he, "aria-label", `Exclude ${e(S).name ?? ""}`), ge(he, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), X("click", he, () => n.onexclude(e(S))), b(ve, he);
      };
      K(ue, (ve) => {
        e(S).depth > 0 && ve(q);
      });
    }
    var Y = h(O, 2);
    {
      var ne = (ve) => {
        var he = uy();
        let ye;
        I((We) => ye = Vt(he, "", ye, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), b(ve, he);
      }, Z = (ve) => {
        var he = dy();
        let ye;
        var We = f(he);
        I(
          (Q, _e, ie) => {
            ye = Vt(he, "", ye, Q), N(We, `${_e ?? ""} files directly inside · ${ie ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
            }),
            () => ft(e(S).here.paths),
            () => ea(e(S).here.bytes)
          ]
        ), b(ve, he);
      };
      K(Y, (ve) => {
        e(S).expanded && e(S).failed ? ve(ne) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ve(Z, 1);
      });
    }
    var fe = h(Y, 2);
    {
      var Se = (ve) => {
        var he = fy();
        let ye;
        I((We) => ye = Vt(he, "", ye, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), b(ve, he);
      };
      K(fe, (ve) => {
        e(S).truncated && ve(Se);
      });
    }
    I(
      (ve, he, ye) => {
        D = Ye(O, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Vt(T, "", z, ve), N(oe, he), N($, ye);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, x) * 11}px` }),
        () => ft(e(S).paths),
        () => ea(e(S).bytes)
      ]
    ), b(k, R);
  }), b(t, _), jt();
}
qt(["click"]);
var py = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), my = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), wy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), _y = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), by = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), yy = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), xy = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), ky = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Sy(t, n) {
  Dt(n, !0);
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
        ["headerSide", "Sides", 0, (W) => Math.floor(W / 2), 1],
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
  let i = /* @__PURE__ */ V(Ut(fh())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Ut(Ai())), w = /* @__PURE__ */ V(Ut(window.innerWidth));
  const v = (W) => e(d) === "light" ? W.light : W.dark, p = (W) => W in ts ? ts : gr, x = (W) => `rgba(${W.r}, ${W.g}, ${W.b}, ${W.a})`, _ = /* @__PURE__ */ F(() => JSON.stringify(e(i), null, 2));
  wn(() => {
    const W = localStorage.getItem(a);
    if (W)
      try {
        m(i, Sl(JSON.parse(W)), !0);
        return;
      } catch {
      }
    Ti();
  });
  function g(W) {
    m(i, Sl({ ...e(i), ...W }), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function k(W) {
    m(i, Sl(W), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function S(W) {
    g({ [W]: p(W)[W] });
  }
  function R() {
    m(d, Ri(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(_)), m(u, !0);
  }
  var D = ky();
  let T;
  var z = f(D), C = h(f(z), 4), L = f(C), E = h(z, 2);
  {
    var B = (W) => {
      var G = xy();
      {
        const Ve = (Ke, Ce = $t, Qe = $t, Ee = $t) => {
          var Je = py();
          let ot;
          I(() => {
            ot = Ye(Je, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), ge(Je, "aria-label", `Reset ${Ce() ?? ""}`);
          }), X("click", Je, function(...yt) {
            Ee()?.apply(this, yt);
          }), b(Ke, Je);
        };
        var U = h(f(G), 2);
        St(U, 17, () => r, ja, (Ke, Ce) => {
          var Qe = wy(), Ee = f(Qe), Je = f(Ee), ot = h(Ee, 2), yt = f(ot), Ie = h(ot, 2);
          St(Ie, 17, () => e(Ce).rows, ja, (Ze, pe) => {
            var be = /* @__PURE__ */ F(() => cs(e(pe), 5));
            let Te = () => e(be)[0], je = () => e(be)[1], at = () => e(be)[2], pt = () => e(be)[3], Rt = () => e(be)[4];
            const le = /* @__PURE__ */ F(() => e(i)[Te()] !== p(Te())[Te()]), te = /* @__PURE__ */ F(() => typeof pt() == "function" ? pt()(e(w)) : pt());
            var Ae = my();
            let De;
            var ct = f(Ae), xt = f(ct), He = h(ct, 2), Le = h(He, 2), ut = h(Le, 2);
            Ve(ut, je, () => e(le), () => () => S(Te())), I(() => {
              De = Ye(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), N(xt, je()), ge(He, "min", at()), ge(He, "max", e(te)), ge(He, "step", Rt()), ge(He, "aria-label", je()), hr(He, e(i)[Te()]), ge(Le, "min", at()), ge(Le, "max", e(te)), ge(Le, "step", Rt()), ge(Le, "aria-label", `${je() ?? ""} value`), hr(Le, e(i)[Te()]);
            }), X("input", He, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), X("input", Le, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), b(Ze, Ae);
          }), I(() => {
            N(Je, e(Ce).title), N(yt, e(Ce).note);
          }), b(Ke, Qe);
        });
        var oe = h(U, 2), ce = f(oe), $ = h(oe, 2), ee = f($), ue = h($, 2);
        St(ue, 17, () => dh, ja, (Ke, Ce) => {
          const Qe = /* @__PURE__ */ F(() => v(e(Ce))), Ee = /* @__PURE__ */ F(() => e(i)[e(Qe)]), Je = /* @__PURE__ */ F(() => e(Ce).base[e(Qe)]);
          var ot = by(), yt = f(ot), Ie = f(yt), Ze = h(Ie), pe = f(Ze), be = h(yt, 2), Te = f(be), je = h(be, 2);
          St(je, 17, () => o, ja, (le, te) => {
            var Ae = /* @__PURE__ */ F(() => cs(e(te), 3));
            let De = () => e(Ae)[0], ct = () => e(Ae)[1], xt = () => e(Ae)[2];
            const He = /* @__PURE__ */ F(() => e(Ee)[De()] !== e(Je)[De()]);
            var Le = _y();
            let ut;
            var mt = f(Le), Mt = f(mt), vt = h(mt, 2), J = h(vt, 2), xe = h(J, 2);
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
          var at = h(je, 2);
          let pt;
          var Rt = f(at);
          I(
            (le, te) => {
              N(Ie, `${s[e(Ce).dark].title ?? ""} `), N(pe, e(d)), N(Te, s[e(Ce).dark].note), pt = Vt(at, "", pt, le), N(Rt, te);
            },
            [
              () => ({ background: x(e(Ee)) }),
              () => x(e(Ee))
            ]
          ), b(Ke, ot);
        });
        var q = h(ue, 2), Y = h(f(q), 4);
        let $e;
        var ne = f(Y), Z = f(ne), fe = h(ne, 2);
        Ve(fe, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var Se = h(q, 2), ve = h(f(Se), 4);
        St(ve, 21, () => l, ja, (Ke, Ce) => {
          var Qe = /* @__PURE__ */ F(() => cs(e(Ce), 2));
          let Ee = () => e(Qe)[0], Je = () => e(Qe)[1];
          var ot = yy(), yt = f(ot), Ie = f(yt), Ze = h(yt);
          I(() => {
            N(Ie, Ee()), N(Ze, ` — ${Je() ?? ""}`);
          }), b(Ke, ot);
        });
        var he = h(Se, 2), ye = h(f(he), 4), We = f(ye), Q = h(We, 2), _e = h(Q, 2), ie = f(_e), me = h(ye, 2);
        I(() => {
          N(ce, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ye(Y, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== ts.blurEdge }), nh(Z, e(i).blurEdge), N(ie, e(u) ? "Copied" : "Copy"), hr(me, e(_));
        }), X("click", $, R), X("change", Z, (Ke) => g({ blurEdge: Ke.currentTarget.checked })), X("click", We, () => k(gr)), X("click", Q, () => k(ts)), X("click", _e, O);
      }
      b(W, G);
    };
    K(E, (W) => {
      e(c) && W(B);
    });
  }
  I(() => {
    T = Ye(D, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ge(C, "title", e(c) ? "Fold away" : "Open"), N(L, e(c) ? "–" : "+");
  }), hd("innerWidth", (W) => m(w, W, !0)), X("click", C, () => m(c, !e(c))), b(t, D), jt();
}
qt(["click", "input", "change"]);
function Bl(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
function My(t, n) {
  const a = t.filter((o) => n.person?.includes(String(o.id))), r = [...a, ...t.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: n.person?.length === 1 && Number(n.person[0]) > 0 };
}
function Ey(t, n) {
  const a = t.person ?? [], r = a.filter((s) => n.includes(s));
  return r.length === a.length ? null : r;
}
var Ty = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Ay = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Ry = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Py = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), zy = /* @__PURE__ */ M("<h2> </h2>"), Oy = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Cy = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Ly = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Ny = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Iy = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Dy = /* @__PURE__ */ M("<!> <!> <!>", 1), jy = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Fy = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), By = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Hy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), qy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Wy = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Uy = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Yy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Ky = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Gy = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Xy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Vy = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Jy = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Zy(t, n) {
  Dt(n, !0);
  const a = location.pathname === "/tune", r = new Qp("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => r.current ? A0 : jm);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(Ut([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(null), _ = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(!1), R = /* @__PURE__ */ V(!1), O = /* @__PURE__ */ V(!1), D = /* @__PURE__ */ V(Ut({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(0);
  function E() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let B = /* @__PURE__ */ V(null), W = /* @__PURE__ */ V(Ut(E())), G = /* @__PURE__ */ V("newest");
  const U = /* @__PURE__ */ F(() => e(G) === "newest" || e(G) === "oldest");
  let oe = /* @__PURE__ */ V(Ut(
    b1()
    // how much each style counts in Best photos, remembered too
  ));
  const ce = /* @__PURE__ */ F(() => e(B)?.mix?.sorts.includes(e(G)) ? e(B).mix.groups : null);
  let $ = /* @__PURE__ */ V(Ut(
    yg()
    // "above" their days, "beside" them, or "off"
  )), ee = /* @__PURE__ */ V(Ut(qb())), ue = /* @__PURE__ */ V(Ut(
    lm()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(null), ne = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(null), fe = /* @__PURE__ */ V(Ut({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ F(() => e(ne) ? e(Z) : e(Y)), ve = /* @__PURE__ */ F(() => e(ne) ? e(fe) : e(D)), he = /* @__PURE__ */ F(() => e(o) === "grid" && !e(ne) && e(D).total === null ? e(z) : null);
  let ye = /* @__PURE__ */ V(null), We = /* @__PURE__ */ V(!1), Q = /* @__PURE__ */ V(Ut([])), _e = /* @__PURE__ */ V(null), ie = null;
  const me = /* @__PURE__ */ F(() => Sc[e(l)]), Ve = /* @__PURE__ */ F(() => e(me).table !== !1), $e = /* @__PURE__ */ F(() => e(Ve) || e(me).tree === !0), Ke = /* @__PURE__ */ F(() => e(me).sheet !== !1 && (e(d) !== null || !e($e))), Ce = /* @__PURE__ */ F(() => ({
    sort: e(G),
    ...e(ce) && { mix: Ac(Tc(e(oe), e(ce))) },
    ...Object.fromEntries(Object.entries(e(W)).filter(([, P]) => P.length > 0))
  })), Qe = /* @__PURE__ */ F(() => ({ ...e(Ce), ...Fl(e(ee)) })), Ee = /* @__PURE__ */ F(() => e(W).kind?.length ? { kind: e(W).kind } : {}), Je = /* @__PURE__ */ F(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ee) })), ot = /* @__PURE__ */ F(() => ({ ...e(Je), ...Fl(e(ee)) })), yt = /* @__PURE__ */ F(() => e(ee).on ? "deck" : "plain"), Ie = /* @__PURE__ */ F(() => e(Q).map((P) => P.key)), Ze = /* @__PURE__ */ F(() => b_(e(Q))), pe = /* @__PURE__ */ F(() => cf(e(ee)));
  zt(() => {
    e(pe), pn(() => {
      m(Q, [], !0), e(
        C
        // it would bring back stacks that are gone
      )?.undo && m(C, null);
    });
  }), zt(() => {
    e(Qe), pn(() => {
      m(_e, null);
    });
  });
  const be = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ F(() => be(e(Ce))), je = /* @__PURE__ */ F(() => be(e(Qe))), at = /* @__PURE__ */ F(() => e(me).rule === !1 || e(w).size === 0 ? [] : e(c).filter((P) => e(w).has(P.key)).map((P) => e(me).toRule(P, e(i))).filter((P) => P && Pd(e(p)?.rules ?? [], P) !== "exclude")), pt = /* @__PURE__ */ F(() => (e(p)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Rt = Uh();
  function le(P, de = null) {
    const { text: Re, again: dt, soon: Lt } = G0(P, gn);
    if (gn && de && dt && e(o) === "grid" && !e(ne) && e(D).total === null) {
      const an = String(P).includes("/api/") ? "Your photos did not load" : Re;
      m(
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
    de && dt && cn.add(de), m(T, { text: Re, retries: cn }, !0);
  }
  function te() {
    const { retries: P } = e(T);
    m(T, null);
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
      return e(T)?.retries.size || m(T, null), await P();
    } catch (Re) {
      return le(Re, de), null;
    }
  }
  function ct(P, { undo: de = null } = {}) {
    m(C, { text: P, undo: de }, !0);
  }
  const xt = () => e(Se)?.refresh();
  async function He(P) {
    const de = await P;
    return e(T)?.retries.has(xt) && m(T, null), de;
  }
  function Le({ error: P, ...de }) {
    return P && le(P, xt), de;
  }
  const ut = yd(
    () => {
      m(S, !0), De(async () => {
        const P = e(d), de = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await Rt(() => Yt.counts(P, de));
        Re || (m(p, dt, !0), m(x, P, !0));
      }).finally(() => {
        m(S, !1);
      });
    },
    220
  );
  async function mt() {
    m(_, "loading");
    const P = await De(() => Yt.files());
    m(_, P, !0), m(k, !1), m(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Mt(P = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      m(c, [], !0);
      return;
    }
    m(O, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (de.live = "1");
    const Re = await De(() => Yt.screen(e(me).name, de));
    m(c, Re?.rows ?? [], !0), m(O, !1);
  }
  let vt = !1;
  zt(() => {
    e(l), e(o), pn(() => {
      m(u, null), m(d, null), m(i, null), wt(), e(o) === "triage" && (Mt(), ut.now(), vt || (vt = !0, mt()));
    });
  }), zt(() => {
    e(i), pn(() => {
      e(o) === "triage" && (wt(), Mt());
    });
  });
  async function J() {
    await De(
      async () => {
        m(B, await Yt.facets(), !0);
      },
      J
    );
  }
  wn(J), zt(() => {
    if (!e(B)) return;
    const P = e(B).stacking?.levels ?? [];
    pn(() => {
      const de = Wb(e(ee), P);
      de !== e(ee) && m(ee, vu(de), !0);
    });
  });
  function xe(P, de) {
    m(W, { ...e(W), [P]: de }, !0);
  }
  function Be(P) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        m(u, P.key, !0), m(
          d,
          {
            ...e(me).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(i, P.key, !0), ut();
        return;
      }
      m(u, P.key, !0), m(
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
    const dt = new Set(e(w)), Lt = !dt.has(P.key), cn = Re && e(v) !== null ? e(c).findIndex((ln) => ln.key === e(v)) : -1, [an, rn] = cn < 0 ? [de, de] : cn < de ? [cn, de] : [de, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(c)[ln].key) : dt.delete(e(c)[ln].key);
    m(w, dt, !0), m(v, P.key, !0);
  }
  function wt() {
    m(w, /* @__PURE__ */ new Set(), !0), m(v, null);
  }
  function _t(P) {
    m(d, P, !0), m(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(P = !1) {
    m(d, null), m(u, null), P && m(i, null), ut.now();
  }
  async function Tt() {
    m(
      k,
      !0
      // the distinct-content number now says so on its face
    ), yi(L), await Mt(), ut.now();
  }
  async function Ne() {
    if (!e(d)) return;
    m(R, !0);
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
    m(R, !1), de && (m(d, null), m(u, null), await Tt());
  }
  async function gt() {
    const P = e(at);
    if (!P.length) {
      wt();
      return;
    }
    m(R, !0);
    for (const de of P)
      if (!await De(() => Yt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    m(R, !1), wt(), m(d, null), m(u, null), await Tt();
  }
  async function Nt(P) {
    if (!P || Di(e(pt), P)) return;
    m(R, !0);
    const de = await De(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    m(R, !1), de && await Tt();
  }
  const Pt = (P) => Nt(Rd(P.p ?? "")), kt = (P) => Nt(P.key);
  async function ke(P) {
    m(R, !0), await De(() => Yt.deleteRule(P.id)), m(R, !1), await Tt();
  }
  async function Oe(P, de) {
    m(R, !0), await De(() => Yt.moveRule(P.id, de)), m(R, !1), await Tt();
  }
  async function Ge() {
    await De(async () => {
      m(B, await Yt.facets(), !0);
    });
  }
  async function Pe(P, de) {
    const Re = await De(() => Yt.override(P.s, de));
    return Re ? (m(k, !0), ut(), Re.decision) : P.o ?? null;
  }
  let rt = /* @__PURE__ */ V(null);
  const it = 15e3;
  let tt = !1;
  const bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = gn && W0() && (bt || navigator.serviceWorker.controller) ? U0({
    onState: (P) => m(rt, P, !0),
    onSaid: ht,
    views: Ft
  }) : null;
  function Ft() {
    const P = Fl(e(ee)), de = (Re) => ({
      sort: Re,
      ...e(B)?.mix?.sorts.includes(Re) && { mix: Ac(Tc(e(oe), e(B).mix.groups)) }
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
    P ? location.replace("/login") : de && performance.now() < it && !e(q) && !e(ye) && !e(We) && !e(ne) && !window.scrollY ? location.reload() : Re && (tt = !0, At());
  }
  async function At() {
    !tt || e(q) || (tt = !1, e(ne) && e(Y)?.refresh(), e(Se)?.refresh(), m(B, await Yt.facets().catch(() => null) ?? e(B), !0));
  }
  zt(() => {
    e(q) || pn(At);
  });
  let Ht = !1;
  zt(() => {
    Ht || !Bt || !e(B) || e(D).total === null || (Ht = !0, Bt.start(bt).catch(() => {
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
    return e(Q).length && de === e(je) && m(Q, w_(e(Q), Re.photos.map(ys)), !0), Re;
  }
  const Jn = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function In(P, de, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e(ne)) {
        if (dt && e(_e) !== null) {
          const Lt = e(Y)?.itemsBetween(e(_e), Re) ?? [];
          m(Q, Ll(e(Q), Lt.map(ys), !Zt(P)), !0);
        } else
          m(Q, Wc(e(Q), ys(P)), !0);
        m(_e, Re, !0);
        return;
      }
      Jt(P, de, Re);
      return;
    }
    De(() => Yt.revealOrigin(P.id));
  }
  function Jt(P, de, Re) {
    m(
      q,
      {
        name: P.k ?? null,
        frames: Jn(P),
        cover: P.id,
        origin: de && Nb(de),
        prints: de ? Ib(de) : /* @__PURE__ */ new Map(),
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
    }, de !== null && m(_e, de, !0);
  }
  function Wa(P) {
    m(Q, Ll(ie.from, P.map(ys), ie.adding), !0);
  }
  function un() {
    ie = null;
  }
  function en() {
    m(Q, [], !0), m(_e, null);
  }
  function tn() {
    const P = e(Q);
    en(), !(P.length < 2) && ct("Selection cleared", {
      undo: () => {
        m(We, !0), m(Q, P, !0);
      }
    });
  }
  function ta(P, de) {
    m(We, !0), m(Q, Wc(e(Q), ys(P)), !0), m(_e, de, !0);
  }
  async function na(P, de = !1) {
    const Re = e(je), { from: dt, items: Lt } = await e(Y)?.dayAround(P) ?? { from: P, items: [] };
    !Lt.length || Re !== e(je) || (m(We, !0), m(Q, Ll(e(Q), Lt.map(ys), de || !Lt.every(Zt)), !0), m(_e, dt, !0));
  }
  function bn(P, de) {
    e(We) ? na(de) : P && Et({ day: P }, de);
  }
  const ca = /* @__PURE__ */ F(() => e(q) !== null && Bl(e(q).at, -1, e(ve).count, e(ve).exhausted) !== null), ar = /* @__PURE__ */ F(() => e(q) !== null && Bl(e(q).at, 1, e(ve).count, e(ve).exhausted) !== null), Kn = 120;
  let Fe = !1, ma = 0;
  async function jr(P, de = !1) {
    const Re = performance.now();
    if (!e(q) || Fe || de && Re - ma < Kn) return;
    const dt = Bl(e(q).at, P, e(ve).count, e(ve).exhausted);
    if (dt !== null) {
      ma = Re, Fe = !0;
      try {
        const Lt = await e(Se)?.walkTo(dt);
        if (!Lt || !e(q)) return;
        Jt(Lt.item, Lt.tile, dt), e(q).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const P = e(q)?.at;
    if (P === void 0 || gn && !e(q).still) return;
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
    const P = e(q)?.at ?? null;
    m(q, null), await Nr(), P !== null && e(Se)?.focusTile(P);
  }
  function kr(P) {
    De(() => Yt.revealPhoto(P.id));
  }
  let ua = /* @__PURE__ */ V(!1);
  const Br = (P) => Sr(() => Yt.fixStack(P));
  async function Sr(P) {
    if (e(ua)) return !1;
    m(ua, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      m(ua, !1);
    }
  }
  async function rr(P, de) {
    const { frames: Re, cover: dt, taken: Lt } = e(q), cn = P === "cover" ? uw(Re, de) : P === "remove" ? dw(de) : fw(Re, Lt);
    if (!await Br(cn)) return;
    ct(P === "reset" && Re.length === 1 ? "Put back in its stack" : Hr[P]);
    const an = P === "remove" ? Re.filter((ln) => ln.id !== de.id) : Re, rn = P === "cover" ? de : an.find((ln) => ln.id === dt) ?? an[0];
    await ms(rn) && (e(q).taken = P === "remove" ? [...Lt, de.s] : P === "reset" ? [] : Lt);
  }
  async function ms(P) {
    if (!e(q)) return !1;
    const de = P ? await e(Se)?.indexOf(P.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (de < 0)
      return m(q, null), !1;
    const { item: Re, tile: dt } = e(Se).tileAt(de);
    return Jt(Re, dt, de), e(q).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ F(() => e(W).kind?.includes(qr) ?? !1);
  async function Wr(P, de) {
    if (!await Sr(() => Yt.takeOut(P, de))) return !1;
    ct(`${ft(P.length)} ${P.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Wr(P, !de) }), await J();
    const Re = e(B)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Re.some((dt) => dt.value === qr) && xe("kind", []), !0;
  }
  async function Ys() {
    await Wr(e(Q).flatMap((P) => P.shas), !e(sr)) && en();
  }
  async function Ur(P) {
    const { frames: de, cover: Re } = e(q);
    if (!await Wr([P.s], !e(sr))) return;
    const dt = de.filter((Lt) => Lt.id !== P.id);
    await ms(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Ua = /* @__PURE__ */ V([]), Sa = !1;
  const Yr = /* @__PURE__ */ F(() => My(e(Q).length ? e(Ua) : [], e(W)));
  zt(() => {
    e(Q), (!gn || ls) && pn(da);
  });
  async function da() {
    if (Sa) return;
    Sa = !0;
    let P = null;
    try {
      for (; P !== e(Q); )
        P = e(Q), m(Ua, P.length ? (await Yt.whoIn(P.flatMap((de) => de.shas))).people : []);
    } catch {
      m(Ua, []);
    } finally {
      Sa = !1;
    }
  }
  async function Mr({ id: P, name: de }) {
    const Re = e(Q).flatMap((an) => an.shas);
    let dt;
    if (!await Sr(async () => dt = await Yt.notIn(P, Re))) return;
    en(), ct(`${de} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(P, de, Re, dt) }), await J();
    const Lt = e(B)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = Ey(e(W), Lt.map((an) => an.value));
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
    if (!await Br(cw(e(Q)))) return;
    en(), ct(`Stacked ${ft(de)} photos`);
    const Re = await e(Y)?.indexOf(P) ?? -1;
    Re >= 0 && e(Y).flash(Re);
  }
  function nn(P, de, Re, dt, Lt) {
    m(ye, { item: P, tile: de, at: Re, x: dt, y: Lt }, !0);
  }
  function Na() {
    const P = e(ye)?.at ?? null;
    m(ye, null), P !== null && e(Se)?.focusTile(P);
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
          run: () => ta(P, Re)
        }
      ],
      ...e(We) && !e(ne) && e(U) && e($) !== "off" ? [{ label: "Select whole day", run: () => na(Re, !0) }] : []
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
    m(q, null), qe = de, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ae(Re.day)), m(ne, { ...Re, photo: dt }, !0);
  }
  async function It(P) {
    const de = await ze({ day: P }, () => It(P));
    !de || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", ae(de.day)), m(ne, { ...de, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), dn();
  }
  async function dn() {
    m(q, null), m(ye, null), e(ne) && (m(ne, null), await Nr(), qe !== null && e(Y)?.flash(qe), qe = null);
  }
  async function Dn() {
    const P = new URLSearchParams(location.search).get("day"), de = P ? await ze({ day: P }, Dn) : null;
    if (!de) {
      dn();
      return;
    }
    m(q, null), m(ye, null), m(ne, { ...de, photo: history.state?.photo ?? null }, !0);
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
      await navigator.clipboard.writeText(x_(
        {
          stacking: e(ee),
          sort: e(G),
          filters: e(W)
        },
        e(Q)
      )), ct(`Copied the ${P === 1 ? "id" : "ids"} of ${ft(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      m(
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
    P.key !== "Escape" || e(o) !== "grid" || e(q) || e(ye) || document.querySelector(".popover") || (e(ne) ? Xt() : e(Q).length ? tn() : m(We, !1));
  }
  zt(() => {
    document.title = e(ne) ? `${mr(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = Jy();
  Ot("popstate", mn, Dn), Ot("keydown", mn, fa, !0);
  var xn = Xe(vn);
  {
    var jn = (P) => {
      var de = Ry(), Re = f(de);
      {
        var dt = (an) => {
          var rn = Ty();
          b(an, rn);
        }, Lt = (an) => {
          var rn = Ay(), ln = Xe(rn), Qn = f(ln), hn = h(ln, 2);
          I(() => N(Qn, e(he).text)), X("click", hn, Ae), b(an, rn);
        };
        K(Re, (an) => {
          e(he).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = h(Re, 2);
      X("click", cn, Wt), b(P, de);
    }, lr = (P) => {
      var de = $n(), Re = Xe(de);
      {
        let dt = /* @__PURE__ */ F(() => e(U) ? e($) : null), Lt = /* @__PURE__ */ F(() => !gn && e(ee).on && e(Q).length > 1 ? Gr : null), cn = /* @__PURE__ */ F(() => ls ? Ys : null), an = /* @__PURE__ */ F(() => gn ? Wt : null), rn = /* @__PURE__ */ F(() => ls ? () => location.assign("/people") : null);
        Uv(Re, () => e(s), (ln, Qn) => {
          Qn(ln, {
            get facets() {
              return e(B);
            },
            get filters() {
              return e(W);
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
            onsort: (hn) => m(G, hn, !0),
            get mixes() {
              return e(ce);
            },
            get mix() {
              return e(oe);
            },
            onmix: (hn) => m(oe, y1(hn), !0),
            ondates: (hn) => m($, xg(hn), !0),
            onstack: (hn) => m(ee, vu(hn), !0),
            get size() {
              return e(ue);
            },
            onzoom: (hn) => m(ue, im(hn), !0),
            onclear: () => m(W, {}, !0),
            onselecting: (hn) => {
              m(We, hn, !0), hn || tn();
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
            ontriage: () => m(o, "triage"),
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
  var Vr = h(xn, 2);
  {
    var Ks = (P) => {
      Sy(P, {});
    };
    K(Vr, (P) => {
      a && P(Ks);
    });
  }
  var Er = h(Vr, 2);
  let Ma;
  var y = f(Er);
  {
    var A = (P) => {
      var de = jy(), Re = f(de), dt = h(Re, 4);
      St(dt, 21, () => Sc, ja, (Mn, Bn, Ga) => {
        var yn = Py();
        let va;
        var Ia = f(yn), ir = f(Ia), Hn = h(Ia, 1, !0);
        I(() => {
          va = Ye(yn, 1, "nav svelte-1n46o8q", null, va, { on: Ga === e(l) }), ge(yn, "aria-current", Ga === e(l) ? "page" : void 0), N(ir, e(Bn).id), N(Hn, e(Bn).title);
        }), X("click", yn, () => m(l, Ga, !0)), b(Mn, yn);
      });
      var Lt = h(dt, 2);
      {
        var cn = (Mn) => {
          var Bn = zy(), Ga = f(Bn);
          I(() => N(Ga, e(me).picker)), b(Mn, Bn);
        };
        K(Lt, (Mn) => {
          e(me).picker && Mn(cn);
        });
      }
      var an = h(Lt, 2);
      {
        var rn = (Mn) => {
          var Bn = Dy(), Ga = Xe(Bn);
          {
            var yn = (Hn) => {
              var aa = Ny(), ra = f(aa);
              {
                var Da = (Va) => {
                  var Ja = Oy(), sa = Xe(Ja), Za = /* @__PURE__ */ F(() => lt.bind(null, !0)), Vs = h(sa, 2), Js = f(Vs);
                  I(() => N(Js, `in ${e(i) ?? ""}`)), X("click", sa, function(...Zs) {
                    e(Za)?.apply(this, Zs);
                  }), b(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = Ly(), sa = Xe(Ja), Za = f(sa), Vs = h(sa, 2);
                  {
                    var Js = (Zs) => {
                      var pf = Cy();
                      b(Zs, pf);
                    };
                    K(Vs, (Zs) => {
                      e(c)[0]?.scope === "whole inventory" && Zs(Js);
                    });
                  }
                  I(() => N(Za, e(me).relive)), X("click", sa, () => Mt(!0)), b(Va, Ja);
                };
                K(ra, (Va) => {
                  e(me).drill && e(i) ? Va(Da) : Va(Xa, -1);
                });
              }
              b(Hn, aa);
            };
            K(Ga, (Hn) => {
              (e(me).drill && e(i) || e(me).relive) && Hn(yn);
            });
          }
          var va = h(Ga, 2);
          {
            var Ia = (Hn) => {
              var aa = Iy();
              b(Hn, aa);
            };
            K(va, (Hn) => {
              e(O) && Hn(Ia);
            });
          }
          var ir = h(va, 2);
          {
            let Hn = /* @__PURE__ */ F(() => e(p)?.rules ?? []);
            $b(ir, {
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
                return e(w);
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
      var ln = h(an, 2);
      {
        var Qn = (Mn) => {
          gy(Mn, {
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
      var hn = h(ln, 2);
      {
        let Mn = /* @__PURE__ */ F(() => e(p)?.rules ?? []), Bn = /* @__PURE__ */ F(() => e(p)?.unmatched ?? null);
        m_(hn, {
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
      var Ka = h(hn, 2);
      i_(Ka, { oncomplete: Ge }), X("click", Re, () => m(o, "grid")), b(P, de);
    };
    K(y, (P) => {
      e(o) === "triage" && P(A);
    });
  }
  var j = h(y, 2), H = f(j);
  {
    var se = (P) => {
      var de = Uy(), Re = Xe(de), dt = f(Re), Lt = h(Re, 2), cn = f(Lt), an = h(Lt, 2);
      a1(an, {
        get counts() {
          return e(p);
        },
        get files() {
          return e(_);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(S);
        },
        onfiles: mt
      });
      var rn = h(an, 2);
      {
        var ln = (yn) => {
          Zw(yn, {});
        };
        K(rn, (yn) => {
          e(me).name === "dimensions" && yn(ln);
        });
      }
      var Qn = h(rn, 2);
      {
        var hn = (yn) => {
          var va = Fy(), Ia = f(va), ir = f(Ia), Hn = h(Ia, 2), aa = f(Hn);
          {
            var ra = (sa) => {
              var Za = fn("Already excluded.");
              b(sa, Za);
            }, Da = (sa) => {
              var Za = fn();
              I(
                (Vs, Js) => N(Za, `Saves ${Vs ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Js ?? ""}`),
                [
                  () => ft(e(at).length),
                  () => e(at).length < e(w).size ? ` ${ft(e(w).size - e(at).length)} already excluded.` : ""
                ]
              ), b(sa, Za);
            };
            K(aa, (sa) => {
              e(at).length ? sa(Da, -1) : sa(ra);
            });
          }
          var Xa = h(Hn, 2), Va = f(Xa), Ja = h(Xa, 2);
          I(
            (sa, Za) => {
              N(ir, `${sa ?? ""} ticked`), Xa.disabled = e(R) || !e(at).length, N(Va, Za), Ja.disabled = e(R);
            },
            [
              () => ft(e(w).size),
              () => e(R) ? "Saving…" : `Exclude ${ft(e(at).length)}`
            ]
          ), X("click", Xa, gt), X("click", Ja, wt), b(yn, va);
        };
        K(Qn, (yn) => {
          e(w).size && yn(hn);
        });
      }
      var Ka = h(Qn, 2);
      {
        let yn = /* @__PURE__ */ F(() => e(x) === e(d) ? e(p) : null);
        f_(Ka, {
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
      var Mn = h(Ka, 2);
      {
        var Bn = (yn) => {
          var va = By(), Ia = f(va), ir = f(Ia);
          {
            var Hn = (ra) => {
              var Da = fn("No kept files match.");
              b(ra, Da);
            }, aa = (ra) => {
              var Da = fn();
              I((Xa) => N(Da, `${Xa ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => ft(e(D).total ?? e(D).count)]), b(ra, Da);
            };
            K(ir, (ra) => {
              e(D).exhausted && !e(D).count ? ra(Hn) : ra(aa, -1);
            });
          }
          b(yn, va);
        }, Ga = (yn) => {
          var va = Wy(), Ia = f(va);
          {
            var ir = (aa) => {
              var ra = Hy();
              b(aa, ra);
            }, Hn = (aa) => {
              var ra = qy(), Da = Xe(ra), Xa = f(Da), Va = h(Da, 2), Ja = f(Va);
              I(() => {
                N(Xa, `${e(me).prompt ?? ""} on the left`), N(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), b(aa, ra);
            };
            K(Ia, (aa) => {
              e(me).sheet === !1 ? aa(ir) : aa(Hn, -1);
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
    K(H, (P) => {
      e(o) === "triage" && P(se);
    });
  }
  var we = h(H, 2);
  {
    var Me = (P) => {
      var de = $n(), Re = Xe(de);
      go(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ F(() => e(o) === "grid" ? e(pe) : ""), cn = /* @__PURE__ */ F(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), an = /* @__PURE__ */ F(() => e(o) === "triage"), rn = /* @__PURE__ */ F(() => e(o) === "grid" && e(We)), ln = /* @__PURE__ */ F(() => e(o) === "grid" ? e(yt) : "plain"), Qn = /* @__PURE__ */ F(() => e(o) === "grid" ? e(ue) : void 0), hn = /* @__PURE__ */ F(() => !e(ne)), Ka = /* @__PURE__ */ F(() => e(o) === "grid" && e(U) ? e(G) : null), Mn = /* @__PURE__ */ F(() => e(o) === "grid" ? nn : null);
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
              onState: (Bn) => m(D, { ...e(D), ...Le(Bn) }, !0)
            }),
            (Bn) => m(Y, Bn, !0),
            () => e(Y)
          );
        }
      }), b(P, de);
    };
    K(we, (P) => {
      (e(Ke) || e(o) === "grid") && P(Me);
    });
  }
  var Ue = h(we, 2);
  {
    var st = (P) => {
      var de = Vy(), Re = f(de);
      {
        var dt = (rn) => {
          var ln = Yy(), Qn = h(Xe(ln), 2);
          X("click", Qn, Xt), b(rn, ln);
        }, Lt = (rn) => {
          var ln = Ky(), Qn = h(Xe(ln), 2);
          X("click", Qn, () => m(W, {}, !0)), b(rn, ln);
        }, cn = /* @__PURE__ */ F(() => Object.values(e(W)).some((rn) => rn.length)), an = (rn) => {
          var ln = Xy(), Qn = h(Xe(ln), 2);
          {
            var hn = (Ka) => {
              var Mn = Gy();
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
  var nt = h(Ue, 2);
  {
    var Ct = (P) => {
      {
        let de = /* @__PURE__ */ F(() => JSON.stringify(e(Je)));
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
            onState: (Re) => m(fe, { ...e(fe), ...Le(Re) }, !0)
          }),
          (Re) => m(Z, Re, !0),
          () => e(Z)
        );
      }
    };
    K(nt, (P) => {
      e(ne) && P(Ct);
    });
  }
  var sn = h(Er, 2);
  {
    var wa = (P) => {
      {
        let de = /* @__PURE__ */ F(() => gn ? null : e(q).name), Re = /* @__PURE__ */ F(() => e(ne) ? null : (cn) => Et({ photo: cn }, e(q).at)), dt = /* @__PURE__ */ F(() => gn ? null : kr), Lt = /* @__PURE__ */ F(() => ls ? Ur : null);
        Kw(P, {
          get frames() {
            return e(q).frames;
          },
          get cover() {
            return e(q).cover;
          },
          get origin() {
            return e(q).origin;
          },
          get prints() {
            return e(q).prints;
          },
          get name() {
            return e(de);
          },
          get still() {
            return e(q).still;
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
      e(q) && P(wa);
    });
  }
  var _a = h(sn, 2);
  {
    var on = (P) => {
      {
        let de = /* @__PURE__ */ F(() => Zn(e(ye)));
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
    K(_a, (P) => {
      e(ye) && P(on);
    });
  }
  var Fn = h(_a, 2);
  let Gs;
  var Xs = f(Fn);
  {
    var vf = (P) => {
      {
        let de = /* @__PURE__ */ F(() => e(T)?.text), Re = /* @__PURE__ */ F(() => e(T)?.retries.size ? { label: "Try again", run: te } : null);
        hu(P, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Re);
          },
          onclose: () => m(T, null)
        });
      }
    };
    K(Xs, (P) => {
      e(T) && P(vf);
    });
  }
  var hf = h(Xs, 2);
  {
    var gf = (P) => {
      var de = $n(), Re = Xe(de);
      go(Re, () => e(C), (dt) => {
        {
          let Lt = /* @__PURE__ */ F(() => e(C)?.text), cn = /* @__PURE__ */ F(() => e(C)?.undo ? { label: "Undo", run: e(C).undo } : null);
          hu(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => m(C, null)
          });
        }
      }), b(P, de);
    };
    K(hf, (P) => {
      e(C) && P(gf);
    });
  }
  I(() => {
    Ma = Ye(Er, 1, "shell", null, Ma, { bare: e(o) === "grid" }), Gs = Ye(Fn, 1, "status", null, Gs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(We) && !e(ne))
    });
  }), b(t, vn), jt();
}
qt(["click"]);
const No = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function gu(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function Qy(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function pu({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function $y(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const e2 = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, mu = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var t2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), n2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), a2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), r2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), s2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), o2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), l2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), i2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), c2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), u2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), d2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), f2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), v2 = /* @__PURE__ */ M("<button><!> <!></button>"), h2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), g2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), p2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), m2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), w2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), _2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), b2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function y2(t, n) {
  Dt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const pe = new URLSearchParams(location.search).get("list");
    return No.find((be) => be.list === pe) ?? No[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, w = /* @__PURE__ */ V(null), v = 0, p = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, _ = /* @__PURE__ */ V(!1), g = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V([]), S = /* @__PURE__ */ V(""), R = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ F(() => e(g) || e(s).list === "rules");
  async function D(pe = !1) {
    if (pe && (e(c) || !e(l))) return;
    const be = pe ? v : ++v;
    m(c, !0), m(u, "");
    try {
      const Te = await Yt.out({ list: e(s).list, ...pe ? e(l) : {} });
      if (be !== v) return;
      m(o, pe ? [...e(o), ...Te.photos] : Te.photos), m(l, Te.next), Te.counts && m(i, Te.counts);
    } catch (Te) {
      be === v && m(u, Te.message, !0);
    } finally {
      be === v && m(c, !1);
    }
  }
  function T(pe) {
    history.replaceState(null, "", pe === No[0] ? "/out" : `/out?list=${pe.list}`), m(s, pe), m(o, []), m(l, null), d = null, m(k, []), W(), scrollTo(0, 0), D();
  }
  async function z(pe, be) {
    W();
    const Te = pe.shiftKey ? d : null;
    if (e(O)) {
      m(k, Qy(e(k), gu(e(o), be, Te))), d = be;
      return;
    }
    const je = Te === null ? !e(o)[be].hidden : e(o)[Te].hidden, at = gu(e(o), be, Te);
    d = be;
    try {
      const pt = await Yt.hide(at, je);
      m(o, $y(e(o), pt.photos, pt.hidden)), m(i, { ...e(i), marked: pt.marked }), m(u, "");
    } catch (pt) {
      m(u, pt.message, !0);
    }
  }
  async function C(pe) {
    try {
      await navigator.clipboard.writeText(pe.join(`
`)), m(S, pe.length === 1 ? "ID copied" : `${ft(pe.length)} IDs copied`, !0), setTimeout(() => m(S, ""), 2e3);
    } catch (be) {
      m(u, be.message, !0);
    }
  }
  function L(pe) {
    m(g, pe, !0), m(k, []), d = null;
  }
  function E() {
    m(_, !1), W();
  }
  function B(pe, be) {
    if (pe.pointerType !== "mouse" || be.hidden && !e(_) || !be.th) return;
    const Te = pe.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const je = Te.right + 540 < document.documentElement.clientWidth;
        m(p, {
          src: pu(be, { large: !0, show: e(_) }),
          x: je ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function W() {
    clearTimeout(x), m(p, null);
  }
  wn(() => (document.title = "Triaged out", D(), W)), zt(() => {
    if (e(o), !e(w) || !e(l)) return;
    const pe = new IntersectionObserver(([be]) => be.isIntersecting && D(!0), { rootMargin: "1200px" });
    return pe.observe(e(w)), () => pe.disconnect();
  });
  var G = b2();
  Ot("scroll", mn, W), Ot("blur", mn, E), Ot("visibilitychange", Ku, () => document.hidden && E());
  var U = Xe(G);
  Mo(U, { title: "Triaged out" });
  var oe = h(U, 2), ce = f(oe), $ = f(ce);
  St($, 17, () => No, (pe) => pe.list, (pe, be) => {
    var Te = n2(), je = f(Te), at = h(je);
    {
      var pt = (Rt) => {
        var le = t2(), te = f(le);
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
  var ee = h($, 2), ue = f(ee);
  {
    var q = (pe) => {
      var be = a2();
      I(() => ge(be, "aria-pressed", e(g))), X("click", be, () => L(!e(g))), b(pe, be);
    };
    K(ue, (pe) => {
      e(s).list !== "rules" && pe(q);
    });
  }
  var Y = h(ue, 2), ne = f(Y), Z = h(ce, 2), fe = f(Z), Se = h(fe);
  {
    var ve = (pe) => {
      var be = fn();
      I((Te) => N(be, `Another ${Te ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), b(pe, be);
    };
    K(Se, (pe) => {
      e(s).list === "rules" && e(i)?.no_preview && pe(ve);
    });
  }
  var he = h(Z, 2);
  {
    var ye = (pe) => {
      var be = r2();
      b(pe, be);
    }, We = (pe) => {
      var be = s2();
      b(pe, be);
    };
    K(he, (pe) => {
      e(O) ? pe(ye) : e(s).list === "picked" && pe(We, 1);
    });
  }
  var Q = h(he, 2);
  {
    var _e = (pe) => {
      var be = o2();
      b(pe, be);
    };
    K(Q, (pe) => {
      e(_) && pe(_e);
    });
  }
  var ie = h(Q, 2);
  {
    var me = (pe) => {
      var be = l2(), Te = f(be);
      I(() => N(Te, `That did not work: ${e(u) ?? ""}`)), b(pe, be);
    };
    K(ie, (pe) => {
      e(u) && pe(me);
    });
  }
  var Ve = h(ie, 2);
  St(Ve, 23, () => e(o), (pe) => pe.s, (pe, be, Te) => {
    var je = v2();
    let at, pt;
    var Rt = f(je);
    {
      var le = (He) => {
        var Le = i2(), ut = h(f(Le), 2);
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
        var Le = u2(), ut = Xe(Le), mt = h(ut, 2);
        {
          var Mt = (vt) => {
            var J = c2();
            b(vt, J);
          };
          K(mt, (vt) => {
            e(be).hidden && e(s).list !== "rules" && vt(Mt);
          });
        }
        I((vt) => ge(ut, "src", vt), [() => pu(e(be), { show: e(_) })]), b(He, Le);
      }, Ae = (He) => {
        var Le = d2(), ut = f(Le);
        I(() => N(ut, e(be).name ?? "No preview")), b(He, Le);
      };
      K(Rt, (He) => {
        e(be).hidden && !e(_) ? He(le) : e(be).th ? He(te, 1) : He(Ae, -1);
      });
    }
    var De = h(Rt, 2);
    {
      var ct = (He) => {
        var Le = f2(), ut = f(Le);
        I((mt) => N(ut, mt), [() => mu(e(be))]), b(He, Le);
      }, xt = /* @__PURE__ */ F(() => mu(e(be)));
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
          selected: e(k).includes(e(be).s)
        }),
        () => e(O) ? e(k).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": e2(e(be)),
          "background-image": e(be).hidden && !e(_) && e(be).th ? `url(${Ii(e(be).th)})` : null
        })
      ]
    ), X("click", je, (He) => z(He, e(Te))), Ot("pointerenter", je, (He) => B(He, e(be))), Ot("pointerleave", je, W), X("contextmenu", je, (He) => {
      He.preventDefault(), W(), m(R, { x: He.clientX, y: He.clientY, s: e(be).s });
    }), b(pe, je);
  });
  var $e = h(Ve, 2);
  {
    var Ke = (pe) => {
      var be = h2();
      b(pe, be);
    }, Ce = (pe) => {
      var be = g2(), Te = f(be);
      I(() => N(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), b(pe, be);
    };
    K($e, (pe) => {
      e(c) ? pe(Ke) : !e(o).length && !e(u) && pe(Ce, 1);
    });
  }
  var Qe = h($e, 2);
  Yn(Qe, (pe) => m(w, pe), () => e(w));
  var Ee = h(oe, 2);
  {
    var Je = (pe) => {
      var be = $n(), Te = Xe(be);
      go(Te, () => e(R), (je) => {
        {
          let at = /* @__PURE__ */ F(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((pt) => () => C([pt]))(e(R).s)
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
            onclose: () => m(R, null)
          });
        }
      }), b(pe, be);
    };
    K(Ee, (pe) => {
      e(R) && pe(Je);
    });
  }
  var ot = h(Ee, 2);
  {
    var yt = (pe) => {
      var be = w2(), Te = f(be);
      {
        var je = (pt) => {
          var Rt = p2(), le = f(Rt);
          I(() => N(le, e(S))), b(pt, Rt);
        }, at = (pt) => {
          var Rt = m2(), le = Xe(Rt), te = f(le), Ae = h(le, 2), De = f(Ae), ct = h(Ae, 2);
          I(
            (xt) => {
              N(te, `${xt ?? ""} selected`), N(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(k).length)]
          ), X("click", Ae, () => C(e(k))), X("click", ct, () => m(k, [])), b(pt, Rt);
        };
        K(Te, (pt) => {
          e(S) ? pt(je) : pt(at, -1);
        });
      }
      b(pe, be);
    };
    K(ot, (pe) => {
      (e(k).length || e(S)) && pe(yt);
    });
  }
  var Ie = h(ot, 2);
  {
    var Ze = (pe) => {
      var be = _2();
      let Te;
      I(() => {
        ge(be, "src", e(p).src), Te = Vt(be, "", Te, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), b(pe, be);
    };
    K(Ie, (pe) => {
      e(p) && pe(Ze);
    });
  }
  I(() => {
    ge(Y, "aria-pressed", e(_)), N(ne, e(_) ? "Blur hidden photos" : "Show hidden photos"), N(fe, `${e(s).about ?? ""} `);
  }), X("click", Y, () => e(_) ? E() : m(_, !0)), b(t, G), jt();
}
qt(["click", "contextmenu"]);
var x2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), k2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), S2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function hi(t, n) {
  Dt(n, !0);
  let a = re(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(n, "onpress", 3, () => {
  }), s = re(n, "word", 3, "marked"), o = re(n, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(g, k) {
    if (g.pointerType !== "mouse") return;
    const S = g.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const R = S.right + 340 < document.documentElement.clientWidth;
        m(
          i,
          {
            s: k.s,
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
    clearTimeout(c), m(i, null);
  }
  zt(() => () => clearTimeout(c));
  var w = S2();
  Ot("scroll", mn, d);
  var v = Xe(w);
  let p;
  St(v, 23, () => n.faces, (g) => g.id, (g, k, S) => {
    var R = x2();
    let O;
    var D = f(R);
    I(
      (T, z, C) => {
        ge(R, "aria-pressed", T), ge(R, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), O = Ye(R, 1, "svelte-1v0n1ex", null, O, C), ge(D, "src", `/f/${e(k).id ?? ""}`);
      },
      [
        () => a().has(e(k).id),
        () => a().has(e(k).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(k).id) })
      ]
    ), X("click", R, () => r()(e(k))), Ot("pointerenter", R, (T) => u(T, e(k))), Ot("pointerleave", R, d), b(g, R);
  });
  var x = h(v, 2);
  {
    var _ = (g) => {
      var k = k2();
      let S;
      I(
        (R) => {
          ge(k, "src", R), S = Vt(k, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), b(g, k);
    };
    K(x, (g) => {
      e(i) && g(_);
    });
  }
  I(() => p = Ye(v, 1, "faces svelte-1v0n1ex", null, p, { good: o() })), b(t, w), jt();
}
qt(["click"]);
var M2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), E2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), T2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function wu(t, n) {
  Dt(n, !0);
  let a = re(n, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(Ut(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      m(s, null), m(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      m(s, (await Yt.faces({ grp: n.group.grp })).faces, !0);
    } catch (T) {
      n.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), $a(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Jh(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = T2(), u = f(c);
  St(u, 20, () => n.group.faces.slice(0, 8), (T) => T, (T, z) => {
    var C = M2();
    I(() => ge(C, "src", `/f/${z ?? ""}`)), b(T, C);
  });
  var d = h(u, 2), w = f(d), v = h(w, 2), p = h(d, 2), x = f(p), _ = f(x), g = h(x, 2), k = f(g), S = h(g, 2), R = f(S), O = h(p, 2);
  {
    var D = (T) => {
      var z = E2(), C = f(z), L = f(C), E = h(C, 2);
      hi(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (B) => m(o, ni(e(o), B.id), !0)
      }), I((B) => N(L, B), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), b(T, z);
    };
    K(O, (T) => {
      e(s) && T(D);
    });
  }
  I(
    (T, z) => {
      ge(w, "placeholder", n.group.animal ? `Which ${n.group.animal} is this?` : "Who is this?"), ge(w, "aria-label", `Name of this ${n.group.animal ?? "person" ?? ""}, in ${n.group.photos ?? ""} photos`), v.disabled = T, N(_, `${z ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), ge(g, "aria-expanded", e(s) !== null), N(k, e(s) ? "Hide them" : "See them all"), S.disabled = a(), N(R, n.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(n.group.photos)
    ]
  ), Ot("submit", d, i), gs(w, () => e(r), (T) => m(r, T)), X("click", g, l), X("click", S, () => n.onanswer({ action: "nobody", grp: n.group.grp })), b(t, c), jt();
}
qt(["click"]);
var A2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), R2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), P2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), z2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), _u = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), O2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), bu = /* @__PURE__ */ M("<button> </button>"), C2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), L2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), N2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), I2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function D2(t, n) {
  Dt(n, !0);
  let a = re(n, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ V(Ut(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ V(Ut(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(!1);
  zt(() => {
    n.version;
    const U = n.person.id;
    let oe = !0;
    return Yt.faces({ person: U }).then(
      (ce) => {
        oe && (m(r, ce.faces), m(s, ce.wrong), m(o, mc(e(o), e(r)), !0), m(l, mc(e(l), e(s)), !0));
      },
      (ce) => oe && n.onfail(ce)
    ), () => oe = !1;
  });
  const d = /* @__PURE__ */ F(() => Qh(e(r) ?? [])), w = (U) => m(o, ni(e(o), U.id), !0);
  async function v(U) {
    await n.onanswer(U) && (m(o, /* @__PURE__ */ new Set(), !0), m(i, ""));
  }
  async function p(U) {
    U.preventDefault();
    const oe = $a(e(c));
    if (!oe || oe === n.person.name) return m(u, !1);
    const ce = n.people.find(($) => $.id !== n.person.id && $.name.toLowerCase() === oe.toLowerCase());
    ce && !confirm(`${ce.name} is already here. Make ${n.person.name} and ${ce.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: oe }) && m(u, !1);
  }
  function x() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const _ = (U) => n.onanswer({ action: "yes", person: n.person.id, faces: U });
  var g = I2(), k = Xe(g), S = f(k);
  {
    var R = (U) => {
      var oe = A2(), ce = f(oe);
      cl(ce, !0);
      var $ = h(ce, 2), ee = h($, 2);
      I(() => $.disabled = a()), Ot("submit", oe, p), gs(ce, () => e(c), (ue) => m(c, ue)), X("click", ee, () => m(u, !1)), b(U, oe);
    }, O = (U) => {
      var oe = R2(), ce = Xe(oe), $ = f(ce), ee = h(ce, 2), ue = f(ee), q = h(ee, 2), Y = h(q, 2);
      I(
        (ne) => {
          N($, n.person.name), N(ue, `See ${ne ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(n.person.photos)]
      ), X("click", ee, () => location.assign(`/?person=${n.person.id}`)), X("click", q, () => (m(c, n.person.name, !0), m(u, !0))), X("click", Y, x), b(U, oe);
    };
    K(S, (U) => {
      e(u) ? U(R) : U(O, -1);
    });
  }
  var D = h(k, 2);
  {
    var T = (U) => {
      var oe = P2();
      b(U, oe);
    }, z = (U) => {
      var oe = z2(), ce = f(oe);
      I(() => N(ce, `No faces are ${n.person.name ?? ""}’s any more.`)), b(U, oe);
    }, C = (U) => {
      var oe = O2(), ce = Xe(oe), $ = f(ce);
      St($, 17, () => e(d), (ne) => ne.level, (ne, Z) => {
        var fe = _u(), Se = f(fe), ve = h(Se), he = f(ve);
        I(
          (ye) => {
            N(Se, `${e(Z).title ?? ""} `), N(he, ye);
          },
          [() => ft(e(Z).faces.length)]
        ), X("click", fe, () => document.getElementById(e(Z).level)?.scrollIntoView({ behavior: "smooth" })), b(ne, fe);
      });
      var ee = h($, 2);
      {
        var ue = (ne) => {
          var Z = _u(), fe = f(Z), Se = h(fe), ve = f(Se);
          I(
            (he) => {
              N(fe, `Not ${n.person.name ?? ""} `), N(ve, he);
            },
            [() => ft(e(s).length)]
          ), X("click", Z, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), b(ne, Z);
        };
        K(ee, (ne) => {
          e(s).length && ne(ue);
        });
      }
      var q = h(ce, 2), Y = f(q);
      I(() => N(Y, `Press the ones that are not ${n.person.name ?? ""}.`)), b(U, oe);
    };
    K(D, (U) => {
      e(r) === null ? U(T) : e(d).length ? U(C, -1) : U(z, 1);
    });
  }
  var L = h(D, 2);
  St(L, 17, () => e(d), (U) => U.level, (U, oe) => {
    const ce = /* @__PURE__ */ F(() => e(oe).faces.filter((ve) => !e(o).has(ve.id)).map((ve) => ve.id));
    var $ = C2(), ee = f($), ue = f(ee), q = f(ue), Y = h(ue, 2);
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
    var Z = h(ee, 2), fe = f(Z), Se = h(Z, 2);
    hi(Se, {
      get faces() {
        return e(oe).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: w
    }), I(() => {
      ge($, "id", e(oe).level), N(q, e(oe).title), N(fe, e(oe).about);
    }), b(U, $);
  });
  var E = h(L, 2);
  {
    var B = (U) => {
      var oe = L2(), ce = f(oe), $ = f(ce), ee = f($), ue = h($, 2);
      {
        var q = (fe) => {
          var Se = bu(), ve = f(Se);
          I(
            (he) => {
              Se.disabled = a(), N(ve, `${he ?? ""} ${n.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", Se, () => _([...e(l)])), b(fe, Se);
        };
        K(ue, (fe) => {
          e(l).size && fe(q);
        });
      }
      var Y = h(ce, 2), ne = f(Y), Z = h(Y, 2);
      hi(Z, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (fe) => m(l, ni(e(l), fe.id), !0)
      }), I(() => {
        N(ee, `Not ${n.person.name ?? ""}`), N(ne, `Taken for ${n.person.name ?? ""} until you said otherwise. Press any that are ${n.person.name ?? ""} after all.`);
      }), b(U, oe);
    };
    K(E, (U) => {
      e(s).length && U(B);
    });
  }
  var W = h(E, 2);
  {
    var G = (U) => {
      var oe = N2(), ce = f(oe), $ = f(ce), ee = h(ce, 2), ue = f(ee), q = h(ee, 2), Y = h(q, 2), ne = h(Y, 2);
      I(
        (Z, fe) => {
          N($, Z), ee.disabled = a(), N(ue, `Not ${n.person.name ?? ""}`), Y.disabled = fe;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Ot("submit", oe, (Z) => {
        Z.preventDefault(), $a(e(i)) && v({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), X("click", ee, () => v({
        action: "not",
        person: n.person.id,
        faces: [...e(o)]
      })), gs(q, () => e(i), (Z) => m(i, Z)), X("click", ne, () => m(o, /* @__PURE__ */ new Set(), !0)), b(U, oe);
    };
    K(W, (U) => {
      e(o).size && U(G);
    });
  }
  b(t, g), jt();
}
qt(["click"]);
var j2 = /* @__PURE__ */ M("<option></option>"), F2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), B2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), H2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), q2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), W2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), U2 = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Y2 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), K2 = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), G2 = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), X2 = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), V2 = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), J2 = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), Z2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Q2 = /* @__PURE__ */ M("<button>Show more</button>"), $2 = /* @__PURE__ */ M("<button> </button>"), ex = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), tx = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function nx(t, n) {
  Dt(n, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(Ut(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(Ut(pc)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const w = /* @__PURE__ */ F(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), v = /* @__PURE__ */ F(() => Vh(e(r)?.groups ?? [])), p = /* @__PURE__ */ F(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), x = ($) => m(s, $.message, !0);
  let _ = 0;
  async function g() {
    clearTimeout(_);
    try {
      m(r, await Yt.people()), yi(l);
    } catch ($) {
      x($);
    }
    e(r)?.matching && (_ = setTimeout(g, 1200));
  }
  async function k($) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      const { person: ee } = await Yt.name($);
      return await g(), $.action === "rename" && S(ee, !0), !0;
    } catch (ee) {
      return x(ee), !1;
    } finally {
      m(o, !1);
    }
  }
  function S($, ee = !1) {
    const ue = $ ? `/people?who=${$}` : "/people";
    ee ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), m(i, $, !0), scrollTo(0, 0);
  }
  wn(() => {
    g();
    const $ = ({ data: ee }) => ee.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(_), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(w) ? `${e(w).name} · People` : "People";
  });
  var R = tx();
  Ot("popstate", mn, () => m(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Xe(R);
  Mo(O, { title: "People" });
  var D = h(O, 2);
  St(D, 21, () => e(r)?.people ?? [], ($) => $.id, ($, ee) => {
    var ue = j2(), q = {};
    I(() => {
      q !== (q = e(ee).name) && (ue.value = (ue.__value = e(ee).name) ?? "");
    }), b($, ue);
  });
  var T = h(D, 2), z = f(T);
  {
    var C = ($) => {
      var ee = F2(), ue = f(ee);
      I(() => N(ue, `That did not work: ${e(s) ?? ""}`)), b($, ee);
    };
    K(z, ($) => {
      e(s) && $(C);
    });
  }
  var L = h(z, 2);
  {
    var E = ($) => {
      var ee = B2();
      b($, ee);
    };
    K(L, ($) => {
      e(r)?.failed && $(E);
    });
  }
  var B = h(L, 2);
  {
    var W = ($) => {
      var ee = $n(), ue = Xe(ee);
      {
        var q = (Y) => {
          var ne = H2();
          b(Y, ne);
        };
        K(ue, (Y) => {
          e(s) || Y(q);
        });
      }
      b($, ee);
    }, G = ($) => {
      var ee = q2();
      b($, ee);
    }, U = ($) => {
      var ee = W2();
      b($, ee);
    }, oe = ($) => {
      var ee = U2(), ue = Xe(ee), q = h(ue, 2);
      go(q, () => e(w).id, (Y) => {
        D2(Y, {
          get person() {
            return e(w);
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
          onanswer: k,
          onfail: x
        });
      }), X("click", ue, () => S(null)), b($, ee);
    }, ce = ($) => {
      var ee = ex(), ue = Xe(ee);
      {
        var q = (Ee) => {
          var Je = V2();
          St(Je, 21, () => e(r).people, (ot) => ot.id, (ot, yt) => {
            var Ie = X2(), Ze = f(Ie);
            {
              var pe = (te) => {
                var Ae = Y2();
                I(() => ge(Ae, "src", `/f/${e(yt).face ?? ""}`)), b(te, Ae);
              }, be = (te) => {
                var Ae = K2();
                b(te, Ae);
              };
              K(Ze, (te) => {
                e(yt).face ? te(pe) : te(be, -1);
              });
            }
            var Te = h(Ze, 2), je = f(Te), at = h(Te, 2), pt = f(at), Rt = h(at, 2);
            {
              var le = (te) => {
                var Ae = G2(), De = f(Ae);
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
          e(r).people.length && Ee(q);
        });
      }
      var Y = h(ue, 2);
      {
        var ne = (Ee) => {
          var Je = Z2(), ot = h(f(Je), 4);
          St(ot, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (Ze) => Ze.grp, (Ze, pe) => {
            wu(Ze, {
              get group() {
                return e(pe);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var yt = h(ot, 2);
          {
            var Ie = (Ze) => {
              var pe = J2(), be = f(pe), Te = f(be);
              I((je) => N(Te, `Show all ${je ?? ""}`), [() => ft(e(v).pets.length)]), X("click", be, () => m(d, !0)), b(Ze, pe);
            };
            K(yt, (Ze) => {
              e(v).pets.length > a && !e(d) && Ze(Ie);
            });
          }
          b(Ee, Je);
        };
        K(Y, (Ee) => {
          e(v).pets.length && Ee(ne);
        });
      }
      var Z = h(Y, 2), fe = f(Z), Se = f(fe), ve = h(fe, 2), he = f(ve);
      {
        var ye = (Ee) => {
          var Je = fn("Finding more photos of the people you named…");
          b(Ee, Je);
        }, We = (Ee) => {
          var Je = fn();
          I((ot) => N(Je, `${ot ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(v).likely.length)]), b(Ee, Je);
        }, Q = (Ee) => {
          var Je = fn("Everybody you seem to know has a name.");
          b(Ee, Je);
        };
        K(he, (Ee) => {
          e(r).matching ? Ee(ye) : e(v).likely.length ? Ee(We, 1) : Ee(Q, -1);
        });
      }
      var _e = h(he, 2);
      {
        var ie = (Ee) => {
          var Je = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          b(Ee, Je);
        };
        K(_e, (Ee) => {
          gn && Ee(ie);
        });
      }
      var me = h(ve, 2);
      St(me, 17, () => e(p).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Je) => {
        wu(Ee, {
          get group() {
            return e(Je);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ve = h(me, 2), $e = f(Ve);
      {
        var Ke = (Ee) => {
          var Je = Q2();
          X("click", Je, () => m(c, e(c) + pc)), b(Ee, Je);
        };
        K($e, (Ee) => {
          e(p).length > e(c) && Ee(Ke);
        });
      }
      var Ce = h($e, 2);
      {
        var Qe = (Ee) => {
          var Je = $2(), ot = f(Je);
          I((yt) => N(ot, `Include ${yt ?? ""} who look like strangers`), [() => ft(e(v).others.length)]), X("click", Je, () => m(u, !0)), b(Ee, Je);
        };
        K(Ce, (Ee) => {
          e(v).others.length && !e(u) && Ee(Qe);
        });
      }
      I(() => N(Se, e(r).people.length ? "Who else is here" : "Who is here")), b($, ee);
    };
    K(B, ($) => {
      e(r) === null ? $(W) : !e(r).ready && gn ? $(G, 1) : e(r).ready ? e(w) ? $(oe, 3) : $(ce, -1) : $(U, 2);
    });
  }
  b(t, R), jt();
}
qt(["click"]);
Eh();
Ti();
const ax = { "/accounts": vg, "/add": Xp, "/people": nx, "/out": y2 };
Dv(ax[location.pathname] ?? Zy, { target: document.getElementById("app") });
