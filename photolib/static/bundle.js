var $s = Array.isArray, oc = Array.prototype.indexOf, Ua = Array.prototype.includes, rs = Array.from, lc = Object.defineProperty, ea = Object.getOwnPropertyDescriptor, ic = Object.getOwnPropertyDescriptors, cc = Object.prototype, uc = Array.prototype, Al = Object.getPrototypeOf, No = Object.isExtensible;
function dc(e) {
  return typeof e == "function";
}
const vn = () => {
};
function fc(e) {
  for (var n = 0; n < e.length; n++)
    e[n]();
}
function Rl() {
  var e, n, r = new Promise((a, s) => {
    e = a, n = s;
  });
  return { promise: r, resolve: e, reject: n };
}
function vc(e, n, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : e;
}
function jr(e, n) {
  if (Array.isArray(e))
    return e;
  if (n === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === n) break;
  return r;
}
const en = 2, ra = 4, as = 8, Pl = 1 << 24, zn = 16, qn = 32, br = 64, Ps = 128, Fn = 512, Gt = 1024, Xt = 2048, Qn = 4096, hn = 8192, Rn = 16384, Yr = 32768, Cs = 1 << 25, Mr = 65536, Wa = 1 << 17, hc = 1 << 18, da = 1 << 19, pc = 1 << 20, sr = 1 << 25, Hr = 65536, Ga = 1 << 21, ta = 1 << 22, Er = 1 << 23, zr = Symbol("$state"), gc = Symbol("legacy props"), mc = Symbol(""), Cl = Symbol("attributes"), Ls = Symbol("class"), Ns = Symbol("style"), Os = Symbol("text"), qa = Symbol("form reset"), Aa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), bc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function _c(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function wc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function yc(e, n, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function xc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function kc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Sc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ec() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Tc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Mc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ac() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Rc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Pc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Cc = 1, Lc = 2, Ll = 4, Nc = 8, Oc = 16, Ic = 1, Dc = 4, jc = 8, zc = 16, Fc = 1, qc = 2, Bc = 4, Nl = 1, Hc = 2, Wt = Symbol("uninitialized"), Kc = "http://www.w3.org/1999/xhtml";
function Yc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Uc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Wc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ol(e) {
  return e === this.v;
}
function Gc(e, n) {
  return e != e ? n == n : e !== n || e !== null && typeof e == "object" || typeof e == "function";
}
function Il(e) {
  return !Gc(e, this.v);
}
let ln = null;
function aa(e) {
  ln = e;
}
function yt(e, n = !1, r) {
  ln = {
    p: ln,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      it
    ),
    l: null
  };
}
function xt(e) {
  var n = (
    /** @type {ComponentContext} */
    ln
  ), r = n.e;
  if (r !== null) {
    n.e = null;
    for (var a of r)
      ei(a);
  }
  return e !== void 0 && (n.x = e), n.i = !0, ln = n.p, e ?? /** @type {T} */
  {};
}
function Dl() {
  return !0;
}
let Ir = [];
function jl() {
  var e = Ir;
  Ir = [], fc(e);
}
function Xn(e) {
  if (Ir.length === 0 && !Sa) {
    var n = Ir;
    queueMicrotask(() => {
      n === Ir && jl();
    });
  }
  Ir.push(e);
}
function Xc() {
  for (; Ir.length > 0; )
    jl();
}
function zl(e) {
  var n = it;
  if (n === null)
    return ft.f |= Er, e;
  if ((n.f & Yr) === 0 && (n.f & ra) === 0)
    throw e;
  Sr(e, n);
}
function Sr(e, n) {
  if (!(n !== null && (n.f & Rn) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Ps) !== 0) {
        if ((n.f & Yr) === 0)
          throw e;
        try {
          n.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      n = n.parent;
    }
    throw e;
  }
}
const Vc = -7169;
function jt(e, n) {
  e.f = e.f & Vc | n;
}
function eo(e) {
  (e.f & Fn) !== 0 || e.deps === null ? jt(e, Gt) : jt(e, Qn);
}
function Fl(e) {
  if (e !== null)
    for (const n of e)
      (n.f & en) === 0 || (n.f & Hr) === 0 || (n.f ^= Hr, Fl(
        /** @type {Derived} */
        n.deps
      ));
}
function ql(e, n, r) {
  (e.f & Xt) !== 0 ? n.add(e) : (e.f & Qn) !== 0 && r.add(e), Fl(e.deps), jt(e, Gt);
}
let Oa = !1;
function Jc(e) {
  var n = Oa;
  try {
    return Oa = !1, [e(), Oa];
  } finally {
    Oa = n;
  }
}
function Bl(e, n) {
  {
    const r = document.body;
    e.autofocus = !0, Xn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Oo = !1;
function Zc() {
  Oo || (Oo = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            n[qa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Qc(e, n, r, a = !0) {
  a && r();
  for (var s of n)
    e.addEventListener(s, r);
  Pa(() => {
    for (var o of n)
      e.removeEventListener(o, r);
  });
}
function ur(e) {
  var n = ft, r = it;
  Bn(null), lr(null);
  try {
    return e();
  } finally {
    Bn(n), lr(r);
  }
}
function $c(e, n, r, a = r) {
  e.addEventListener(n, () => ur(r));
  const s = (
    /** @type {any} */
    e[qa]
  );
  s ? e[qa] = () => {
    s(), a(!0);
  } : e[qa] = () => a(!0), Zc();
}
function eu(e) {
  let n = 0, r = Kr(0), a;
  return () => {
    so() && (t(r), ss(() => (n === 0 && (a = on(() => e(() => Ea(r)))), n += 1, () => {
      Xn(() => {
        n -= 1, n === 0 && (a?.(), a = void 0, Ea(r));
      });
    })));
  };
}
var tu = Mr | da;
function nu(e, n, r, a) {
  new ru(e, n, r, a);
}
class ru {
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
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #p = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #g = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #b = eu(() => (this.#d = Kr(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(n, r, a, s) {
    this.#e = n, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        it
      );
      l.b = this, l.f |= Ps, a(o);
    }, this.parent = /** @type {Effect} */
    it.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ca(() => {
      this.#v();
    }, tu);
  }
  #m() {
    try {
      this.#o = jn(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(n);
    Xn(s), r && (this.#i = jn(() => {
      r(
        this.#e,
        () => n,
        () => a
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
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Wc();
        return;
      }
      r = !0, a && Pc(), this.#i !== null && qr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(n, s), a = !1;
      } catch (l) {
        Sr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#n = jn(() => n(this.#e)), Xn(() => {
      var r = this.#s = document.createDocumentFragment(), a = mr();
      r.append(a), this.#o = this.#h(() => jn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, qr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ot
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = jn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        lo(this.#o, n);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = jn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ot
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(n) {
    this.is_pending = !1, n.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(n) {
    ql(n, this.#f, this.#g);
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
    var r = it, a = ft, s = ln;
    lr(this.#a), Bn(this.#a), aa(this.#a.ctx);
    try {
      return Ar.ensure(), n();
    } catch (o) {
      return zl(o), null;
    } finally {
      lr(r), Bn(a), aa(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(n, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(n, r);
      return;
    }
    this.#c += n, this.#c === 0 && (this.#w(r), this.#n && qr(this.#n, () => {
      this.#n = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(n, r) {
    this.#k(n, r), this.#p += n, !(!this.#d || this.#u) && (this.#u = !0, Xn(() => {
      this.#u = !1, this.#d && sa(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#b(), t(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    ot?.is_fork ? (this.#o && ot.skip_effect(this.#o), this.#n && ot.skip_effect(this.#n), this.#i && ot.skip_effect(this.#i), ot.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (kn(this.#o), this.#o = null), this.#n && (kn(this.#n), this.#n = null), this.#i && (kn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return jn(() => {
            var i = (
              /** @type {Effect} */
              it
            );
            i.b = this, i.f |= Ps, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Sr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Xn(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        Sr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Sr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function au(e, n, r, a) {
  const s = Ta;
  var o = e.filter((m) => !m.settled), l = n.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    it
  ), c = su(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & Rn) === 0) {
      c();
      try {
        a([...l, ...m]);
      } catch (_) {
        Sr(_, i);
      }
      Xa();
    }
  }
  var h = Hl();
  if (r.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((m) => /* @__PURE__ */ ou(m))).then(d).catch((m) => Sr(m, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Xa();
  }) : v();
}
function su() {
  var e = (
    /** @type {Effect} */
    it
  ), n = ft, r = ln, a = (
    /** @type {Batch} */
    ot
  );
  return function(o = !0) {
    lr(e), Bn(n), aa(r), o && (e.f & Rn) === 0 && (a?.activate(), a?.apply());
  };
}
function Xa(e = !0) {
  lr(null), Bn(null), aa(null), e && ot?.deactivate();
}
function Hl() {
  var e = (
    /** @type {Effect} */
    it
  ), n = e.b, r = (
    /** @type {Batch} */
    ot
  ), a = !!n?.is_rendered();
  return n?.update_pending_count(1, r), r.increment(a, e), () => {
    n?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ta(e) {
  var n = en | Xt;
  return it !== null && (it.f |= da), {
    ctx: ln,
    deps: null,
    effects: null,
    equals: Ol,
    f: n,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Wt
    ),
    wv: 0,
    parent: it,
    ac: null
  };
}
const _a = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ou(e, n, r) {
  let a = (
    /** @type {Effect | null} */
    it
  );
  a === null && wc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Kr(
    /** @type {V} */
    Wt
  ), l = !ft, i = /* @__PURE__ */ new Set();
  return xu(() => {
    var c = (
      /** @type {Effect} */
      it
    ), u = Rl();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (m) => {
        m !== Aa && u.reject(m);
      }).finally(Xa);
    } catch (m) {
      u.reject(m), Xa();
    }
    var d = (
      /** @type {Batch} */
      ot
    );
    if (l) {
      if ((c.f & Yr) !== 0)
        var h = Hl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(_a);
      else
        for (const m of i.values())
          m.reject(_a);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (m, _ = void 0) => {
      h?.(), i.delete(u), _ !== _a && (d.activate(), _ ? (o.f |= Er, sa(o, _)) : ((o.f & Er) !== 0 && (o.f ^= Er), sa(o, m)), d.deactivate());
    };
    u.promise.then(v, (m) => v(null, m || "unknown"));
  }), Pa(() => {
    for (const c of i)
      c.reject(_a);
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
function I(e) {
  const n = /* @__PURE__ */ Ta(e);
  return si(n), n;
}
// @__NO_SIDE_EFFECTS__
function to(e) {
  const n = /* @__PURE__ */ Ta(e);
  return n.equals = Il, n;
}
function lu(e) {
  var n = e.effects;
  if (n !== null) {
    e.effects = null;
    for (var r = 0; r < n.length; r += 1)
      kn(
        /** @type {Effect} */
        n[r]
      );
  }
}
function no(e) {
  var n, r = it, a = e.parent;
  if (!_r && a !== null && e.v !== Wt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Rn | hn)) !== 0)
    return Yc(), e.v;
  lr(a);
  try {
    e.f &= ~Hr, lu(e), n = ci(e);
  } finally {
    lr(r);
  }
  return n;
}
function Kl(e) {
  var n = no(e);
  if (!e.equals(n) && (e.wv = li(), (!ot?.is_fork || e.deps === null) && (ot !== null ? (ot.capture(e, n, !0), Is?.capture(e, n, !0)) : e.v = n, e.deps === null))) {
    jt(e, Gt);
    return;
  }
  _r || (Vn !== null ? (so() || ot?.is_fork) && Vn.set(e, n) : eo(e));
}
function iu(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && ur(() => {
        n.ac.abort(Aa), n.ac = null;
      }), n.fn !== null && (n.teardown = vn), Ma(n, 0), oo(n));
}
function Yl(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      n.teardown && n.fn !== null && oa(n);
}
let ds = null, Wr = null, ot = null, Is = null, Vn = null, Ds = null, Sa = !1, fs = !1, Zr = null, Ba = null;
var Io = 0;
let cu = 1;
class Ar {
  id = cu++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #r = null;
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
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #n = /* @__PURE__ */ new Map();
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
  #p = [];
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
  #g = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    Wr === null ? ds = Wr = this : (Wr.#t = this, this.#r = Wr), Wr = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var n = a, r = !1; n.parent !== null; ) {
        if (this.#f.has(n)) {
          r = !0;
          break;
        }
        n = n.parent;
      }
      if (!r)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(n) {
    this.#f.has(n) || this.#f.set(n, { d: [], m: [] }), this.#g.delete(n);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(n, r = (a) => this.schedule(a)) {
    var a = this.#f.get(n);
    if (a) {
      this.#f.delete(n);
      for (var s of a.d)
        jt(s, Xt), r(s);
      for (s of a.m)
        jt(s, Qn), r(s);
    }
    this.#g.add(n);
  }
  #m() {
    this.#e = !0, Io++ > 1e3 && (this.#h(), du());
    for (const c of this.#c)
      this.#u.delete(c), jt(c, Xt), this.schedule(c);
    for (const c of this.#u)
      jt(c, Qn), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var r = Zr = [], a = [], s = Ba = [];
    for (const c of n)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Gl(c), this.#b() || this.discard(), u;
      }
    if (ot = null, s.length > 0) {
      var o = Ar.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Zr = null, Ba = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Wl(c, u);
      s.length > 0 && /** @type {unknown} */
      ot.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Is = this, Do(a), Do(r), Is = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ot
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
  #y(n, r, a) {
    n.f ^= Gt;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (qn | br)) !== 0, i = l && (o & Gt) !== 0, c = i || (o & hn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Gt : (o & ra) !== 0 ? r.push(s) : La(s) && ((o & zn) !== 0 && this.#u.add(s), oa(s));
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
    for (var n = this.#r; n !== null; ) {
      if (!n.is_fork) {
        for (const [r, [, a]] of this.current)
          if (n.current.has(r) && !a)
            return n;
      }
      n = n.#r;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(n) {
    for (const [a, s] of n.current)
      !this.previous.has(a) && n.previous.has(a) && this.previous.set(a, n.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of n.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    n.async_deriveds.clear(), this.transfer_effects(n.#c, n.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & en) !== 0 && (a.f & (Xt | Qn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & en) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ta | zn) && !this.async_deriveds.has(l) && (this.#u.delete(l), jt(l, Xt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => n.discard()), n.#h(), ot = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var r = 0; r < n.length; r += 1)
      ql(n[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, r, a = !1) {
    n.v !== Wt && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Er) === 0 && (this.current.set(n, [r, a]), Vn?.set(n, r)), this.is_fork || (n.v = r);
  }
  activate() {
    ot = this;
  }
  deactivate() {
    ot = null, Vn = null;
  }
  flush() {
    try {
      fs = !0, ot = this, this.#m();
    } finally {
      Io = 0, Ds = null, Zr = null, Ba = null, fs = !1, ot = null, Vn = null, Fr.clear();
    }
  }
  discard() {
    for (const n of this.#a) n(this);
    this.#a.clear();
    for (const n of this.async_deriveds.values())
      n.reject(_a);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#p.push(n);
  }
  #w() {
    for (let h = ds; h !== null; h = h.#t) {
      var n = h.id < this.id, r = [];
      for (const [v, [m, _]] of this.current) {
        if (h.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (n && m !== a)
            h.current.set(v, [m, _]);
          else
            continue;
        }
        r.push(v);
      }
      if (n)
        for (const [v, m] of this.async_deriveds) {
          const _ = h.async_deriveds.get(v);
          _ && m.promise.then(_.resolve).catch(_.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          n && h.discard();
        else if (r.length > 0) {
          if (n)
            for (const v of this.#g)
              h.unskip_effect(v, (m) => {
                (m.f & (zn | ta)) !== 0 ? h.schedule(m) : h.#v([m]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Ul(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, m]) => {
            const _ = this.current.get(v);
            return _ ? _[0] !== m[0] || _[1] !== m[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (Rn | hn | Wa)) === 0 && ro(v, u, i) && ((v.f & (ta | zn)) !== 0 ? (jt(v, Xt), h.schedule(v)) : h.#c.add(v));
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
  increment(n, r) {
    if (this.#o += 1, n) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(n, r) {
    if (this.#o -= 1, n) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Xn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(n, r) {
    for (const a of n)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    n.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(n) {
    this.#l.add(n);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(n) {
    this.#a.add(n);
  }
  settled() {
    return (this.#i ??= Rl()).promise;
  }
  static ensure() {
    if (ot === null) {
      const n = ot = new Ar();
      !fs && !Sa && Xn(() => {
        n.#e || n.flush();
      });
    }
    return ot;
  }
  apply() {
    {
      Vn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (Ds = n, n.b?.is_pending && (n.f & (ra | as | Pl)) !== 0 && (n.f & Yr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var r = n; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Zr !== null && r === it && (ft === null || (ft.f & en) === 0))
        return;
      if ((a & (br | qn)) !== 0) {
        if ((a & Gt) === 0)
          return;
        r.f ^= Gt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var n = this.#r, r = this.#t;
      n === null ? ds = r : n.#t = r, r === null ? Wr = n : r.#r = n, this.linked = !1;
    }
  }
}
function uu(e) {
  var n = Sa;
  Sa = !0;
  try {
    for (var r; ; ) {
      if (Xc(), ot === null)
        return (
          /** @type {T} */
          r
        );
      ot.flush();
    }
  } finally {
    Sa = n;
  }
}
function du() {
  try {
    Ec();
  } catch (e) {
    Sr(e, Ds);
  }
}
let vr = null;
function Do(e) {
  var n = e.length;
  if (n !== 0) {
    for (var r = 0; r < n; ) {
      var a = e[r++];
      if ((a.f & (Rn | hn)) === 0 && La(a) && (vr = /* @__PURE__ */ new Set(), oa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ni(a), vr?.size > 0)) {
        Fr.clear();
        for (const s of vr) {
          if ((s.f & (Rn | hn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            vr.has(l) && (vr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Rn | hn)) === 0 && oa(c);
          }
        }
        vr.clear();
      }
    }
    vr = null;
  }
}
function Ul(e, n, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & en) !== 0 ? Ul(
        /** @type {Derived} */
        s,
        n,
        r,
        a
      ) : (o & (ta | zn)) !== 0 && (o & Xt) === 0 && ro(s, n, a) && (jt(s, Xt), ao(
        /** @type {Effect} */
        s
      ));
    }
}
function ro(e, n, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ua.call(n, s))
        return !0;
      if ((s.f & en) !== 0 && ro(
        /** @type {Derived} */
        s,
        n,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function ao(e) {
  ot.schedule(e);
}
function Wl(e, n) {
  if (!((e.f & qn) !== 0 && (e.f & Gt) !== 0)) {
    (e.f & Xt) !== 0 ? n.d.push(e) : (e.f & Qn) !== 0 && n.m.push(e), jt(e, Gt);
    for (var r = e.first; r !== null; )
      Wl(r, n), r = r.next;
  }
}
function Gl(e) {
  jt(e, Gt);
  for (var n = e.first; n !== null; )
    Gl(n), n = n.next;
}
let Va = /* @__PURE__ */ new Set();
const Fr = /* @__PURE__ */ new Map();
let Xl = !1;
function Kr(e, n) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Ol,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, n) {
  const r = Kr(e);
  return si(r), r;
}
// @__NO_SIDE_EFFECTS__
function fu(e, n = !1, r = !0) {
  const a = Kr(e);
  return n || (a.equals = Il), a;
}
function b(e, n, r = !1) {
  ft !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Jn || (ft.f & Wa) !== 0) && Dl() && (ft.f & (en | zn | ta | Wa)) !== 0 && (or === null || !or.has(e)) && Rc();
  let a = r ? St(n) : n;
  return sa(e, a, Ba);
}
function sa(e, n, r = null) {
  if (!e.equals(n)) {
    Fr.set(e, _r ? n : e.v);
    var a = Ar.ensure();
    if (a.capture(e, n), (e.f & en) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Xt) !== 0 && no(s), Vn === null && eo(s);
    }
    e.wv = li(), Vl(e, Xt, r), it !== null && (it.f & Gt) !== 0 && (it.f & (qn | br)) === 0 && (In === null ? Eu([e]) : In.push(e)), !a.is_fork && Va.size > 0 && !Xl && vu();
  }
  return n;
}
function vu() {
  Xl = !1;
  for (const e of Va) {
    (e.f & Gt) !== 0 && jt(e, Qn);
    let n;
    try {
      n = La(e);
    } catch {
      n = !0;
    }
    n && oa(e);
  }
  Va.clear();
}
function hu(e, n = 1) {
  var r = t(e), a = n === 1 ? r++ : r--;
  return b(e, r), a;
}
function Ea(e) {
  b(e, e.v + 1);
}
function Vl(e, n, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Xt) === 0;
      if (c && jt(l, n), (i & Wa) !== 0)
        Va.add(
          /** @type {Effect} */
          l
        );
      else if ((i & en) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Vn?.delete(u), (i & Hr) === 0 && (i & Fn && (it === null || (it.f & Ga) === 0) && (l.f |= Hr), Vl(u, Qn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & zn) !== 0 && vr !== null && vr.add(d), r !== null ? r.push(d) : ao(d);
      }
    }
}
function St(e) {
  if (typeof e != "object" || e === null || zr in e)
    return e;
  const n = Al(e);
  if (n !== cc && n !== uc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = $s(e), s = /* @__PURE__ */ X(0), o = Br, l = (i) => {
    if (Br === o)
      return i();
    var c = ft, u = Br;
    Bn(null), Fo(o);
    var d = i();
    return Bn(c), Fo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Mc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ X(u.value);
          return r.set(c, h), h;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ X(Wt));
            r.set(c, d), Ea(s);
          }
        } else
          b(u, Wt), Ea(s);
        return !0;
      },
      get(i, c, u) {
        if (c === zr)
          return e;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || ea(i, c)?.writable) && (d = l(() => {
          var m = St(h ? i[c] : Wt), _ = /* @__PURE__ */ X(m);
          return _;
        }), r.set(c, d)), d !== void 0) {
          var v = t(d);
          return v === Wt ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = t(d));
        } else if (u === void 0) {
          var h = r.get(c), v = h?.v;
          if (h !== void 0 && v !== Wt)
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
        if (c === zr)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Wt || Reflect.has(i, c);
        if (u !== void 0 || it !== null && (!d || ea(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? St(i[c]) : Wt, m = /* @__PURE__ */ X(v);
            return m;
          }), r.set(c, u));
          var h = t(u);
          if (h === Wt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = r.get(c), v = c in i;
        if (a && c === "length")
          for (var m = u; m < /** @type {Source<number>} */
          h.v; m += 1) {
            var _ = r.get(m + "");
            _ !== void 0 ? b(_, Wt) : m in i && (_ = l(() => /* @__PURE__ */ X(Wt)), r.set(m + "", _));
          }
        if (h === void 0)
          (!v || ea(i, c)?.writable) && (h = l(() => /* @__PURE__ */ X(void 0)), b(h, St(u)), r.set(c, h));
        else {
          v = h.v !== Wt;
          var y = l(() => St(u));
          b(h, y);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= x.v && b(x, k + 1);
          }
          Ea(s);
        }
        return !0;
      },
      ownKeys(i) {
        t(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== Wt;
        });
        for (var [u, d] of r)
          d.v !== Wt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Ac();
      }
    }
  );
}
function jo(e) {
  try {
    if (e !== null && typeof e == "object" && zr in e)
      return e[zr];
  } catch {
  }
  return e;
}
function pu(e, n) {
  return Object.is(jo(e), jo(n));
}
var an, Jl, Zl, Ql;
function gu() {
  if (an === void 0) {
    an = window, Jl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, n = Node.prototype, r = Text.prototype;
    Zl = ea(n, "firstChild").get, Ql = ea(n, "nextSibling").get, No(e) && (e[Ls] = void 0, e[Cl] = null, e[Ns] = void 0, e.__e = void 0), No(r) && (r[Os] = void 0);
  }
}
function mr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
  return (
    /** @type {TemplateNode | null} */
    Zl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ra(e) {
  return (
    /** @type {TemplateNode | null} */
    Ql.call(e)
  );
}
function f(e, n) {
  return /* @__PURE__ */ hr(e);
}
function Je(e, n = !1) {
  {
    var r = /* @__PURE__ */ hr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ra(r) : r;
  }
}
function p(e, n = 1, r = !1) {
  let a = e;
  for (; n--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ra(a);
  return a;
}
function mu(e) {
  e.textContent = "";
}
function $l() {
  return !1;
}
function bu(e, n, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function _u(e) {
  it === null && (ft === null && Sc(), kc()), _r && xc();
}
function wu(e, n) {
  var r = n.last;
  r === null ? n.last = n.first = e : (r.next = e, e.prev = r, n.last = e);
}
function wr(e, n) {
  var r = it;
  r !== null && (r.f & hn) !== 0 && (e |= hn);
  var a = {
    ctx: ln,
    deps: null,
    nodes: null,
    f: e | Xt | Fn,
    first: null,
    fn: n,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  ot?.register_created_effect(a);
  var s = a;
  if ((e & ra) !== 0)
    Zr !== null ? Zr.push(a) : Ar.ensure().schedule(a);
  else if (n !== null) {
    try {
      oa(a);
    } catch (l) {
      throw kn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & da) === 0 && (s = s.first, (e & zn) !== 0 && (e & Mr) !== 0 && s !== null && (s.f |= Mr));
  }
  if (s !== null && (s.parent = r, r !== null && wu(s, r), ft !== null && (ft.f & en) !== 0 && (e & br) === 0)) {
    var o = (
      /** @type {Derived} */
      ft
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function so() {
  return ft !== null && !Jn;
}
function Pa(e) {
  const n = wr(as, null);
  return jt(n, Gt), n.teardown = e, n;
}
function Lt(e) {
  _u();
  var n = (
    /** @type {Effect} */
    it.f
  ), r = !ft && (n & qn) !== 0 && ln !== null && !ln.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      ln
    );
    (a.e ??= []).push(e);
  } else
    return ei(e);
}
function ei(e) {
  return wr(ra | pc, e);
}
function yu(e) {
  Ar.ensure();
  const n = wr(br | da, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? qr(n, () => {
      kn(n), a(void 0);
    }) : (kn(n), a(void 0));
  });
}
function fa(e) {
  return wr(ra, e);
}
function xu(e) {
  return wr(ta | da, e);
}
function ss(e, n = 0) {
  return wr(as | n, e);
}
function j(e, n = [], r = [], a = []) {
  au(a, n, r, (s) => {
    wr(as, () => {
      e(...s.map(t));
    });
  });
}
function Ca(e, n = 0) {
  var r = wr(zn | n, e);
  return r;
}
function jn(e) {
  return wr(qn | da, e);
}
function ti(e) {
  var n = e.teardown;
  if (n !== null) {
    const r = _r, a = ft;
    zo(!0), Bn(null);
    try {
      n.call(null);
    } finally {
      zo(r), Bn(a);
    }
  }
}
function oo(e, n = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && ur(() => {
      s.abort(Aa);
    });
    var a = r.next;
    (r.f & br) !== 0 ? r.parent = null : kn(r, n), r = a;
  }
}
function ku(e) {
  for (var n = e.first; n !== null; ) {
    var r = n.next;
    (n.f & qn) === 0 && kn(n), n = r;
  }
}
function kn(e, n = !0) {
  var r = !1;
  (n || (e.f & hc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Su(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Cs, oo(e, n && !r), Ma(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ti(e), e.f ^= Cs, e.f |= Rn;
  var s = e.parent;
  s !== null && s.first !== null && ni(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Su(e, n) {
  for (; e !== null; ) {
    var r = e === n ? null : /* @__PURE__ */ Ra(e);
    e.remove(), e = r;
  }
}
function ni(e) {
  var n = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), n !== null && (n.first === e && (n.first = a), n.last === e && (n.last = r));
}
function qr(e, n, r = !0) {
  var a = [];
  ri(e, a, !0);
  var s = () => {
    r && kn(e), n && n();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function ri(e, n, r) {
  if ((e.f & hn) === 0) {
    e.f ^= hn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && n.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & br) === 0) {
        var l = (s.f & Mr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & qn) !== 0 && (e.f & zn) !== 0;
        ri(s, n, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ja(e) {
  ai(e, !0);
}
function ai(e, n) {
  if ((e.f & hn) !== 0) {
    e.f ^= hn, (e.f & Gt) === 0 && (jt(e, Xt), Ar.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Mr) !== 0 || (r.f & qn) !== 0;
      ai(r, s ? n : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function lo(e, n) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ra(r);
      n.append(r), r = s;
    }
}
let Ha = !1, _r = !1;
function zo(e) {
  _r = e;
}
let ft = null, Jn = !1;
function Bn(e) {
  ft = e;
}
let it = null;
function lr(e) {
  it = e;
}
let or = null;
function si(e) {
  ft !== null && (or ??= /* @__PURE__ */ new Set()).add(e);
}
let wn = null, An = 0, In = null;
function Eu(e) {
  In = e;
}
let oi = 1, Dr = 0, Br = Dr;
function Fo(e) {
  Br = e;
}
function li() {
  return ++oi;
}
function La(e) {
  var n = e.f;
  if ((n & Xt) !== 0)
    return !0;
  if (n & en && (e.f &= ~Hr), (n & Qn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (La(
        /** @type {Derived} */
        o
      ) && Kl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (n & Fn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Vn === null && jt(e, Gt);
  }
  return !1;
}
function ii(e, n, r = !0) {
  var a = e.reactions;
  if (a !== null && !(or !== null && or.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & en) !== 0 ? ii(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (r ? jt(o, Xt) : (o.f & Gt) !== 0 && jt(o, Qn), ao(
        /** @type {Effect} */
        o
      ));
    }
}
function ci(e) {
  var n = wn, r = An, a = In, s = ft, o = or, l = ln, i = Jn, c = Br, u = e.f;
  wn = /** @type {null | Value[]} */
  null, An = 0, In = null, ft = (u & (qn | br)) === 0 ? e : null, or = null, aa(e.ctx), Jn = !1, Br = ++Dr, e.ac !== null && (ur(() => {
    e.ac.abort(Aa);
  }), e.ac = null);
  try {
    e.f |= Ga;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= Yr;
    var v = e.deps, m = ot?.is_fork;
    if (wn !== null) {
      var _;
      if (m || Ma(e, An), v !== null && An > 0)
        for (v.length = An + wn.length, _ = 0; _ < wn.length; _++)
          v[An + _] = wn[_];
      else
        e.deps = v = wn;
      if (so() && (e.f & Fn) !== 0)
        for (_ = An; _ < v.length; _++)
          (v[_].reactions ??= []).push(e);
    } else !m && v !== null && An < v.length && (Ma(e, An), v.length = An);
    if (Dl() && In !== null && !Jn && v !== null && (e.f & (en | Qn | Xt)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      In.length; _++)
        ii(
          In[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Dr++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = Dr;
      if (n !== null)
        for (const y of n)
          y.rv = Dr;
      In !== null && (a === null ? a = In : a.push(.../** @type {Source[]} */
      In));
    }
    return (e.f & Er) !== 0 && (e.f ^= Er), h;
  } catch (y) {
    return zl(y);
  } finally {
    e.f ^= Ga, wn = n, An = r, In = a, ft = s, or = o, aa(l), Jn = i, Br = c;
  }
}
function Tu(e, n) {
  let r = n.reactions;
  if (r !== null) {
    var a = oc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = n.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (n.f & en) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (wn === null || !Ua.call(wn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Fn) !== 0 && (o.f ^= Fn, o.f &= ~Hr), o.v !== Wt && eo(o), o.ac !== null && ur(() => {
      o.ac.abort(Aa), o.ac = null, jt(o, Xt);
    }), iu(o), Ma(o, 0);
  }
}
function Ma(e, n) {
  var r = e.deps;
  if (r !== null)
    for (var a = n; a < r.length; a++)
      Tu(e, r[a]);
}
function oa(e) {
  var n = e.f;
  if ((n & Rn) === 0) {
    jt(e, Gt);
    var r = it, a = Ha;
    it = e, Ha = (n & (qn | br)) === 0;
    try {
      (n & (zn | Pl)) !== 0 ? ku(e) : oo(e), ti(e);
      var s = ci(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = oi;
      var o;
    } finally {
      Ha = a, it = r;
    }
  }
}
async function Rr() {
  await Promise.resolve(), uu();
}
function t(e) {
  var n = e.f, r = (n & en) !== 0;
  if (ft !== null && !Jn) {
    var a = it !== null && (it.f & Rn) !== 0;
    if (!a && (or === null || !or.has(e))) {
      var s = ft.deps;
      if ((ft.f & Ga) !== 0)
        e.rv < Dr && (e.rv = Dr, wn === null && s !== null && s[An] === e ? An++ : wn === null ? wn = [e] : wn.push(e));
      else {
        ft.deps ??= [], Ua.call(ft.deps, e) || ft.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [ft] : Ua.call(o, ft) || o.push(ft);
      }
    }
  }
  if (_r && Fr.has(e))
    return Fr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (_r) {
      var i = l.v;
      return ((l.f & Gt) === 0 && l.reactions !== null || di(l)) && (i = no(l)), Fr.set(l, i), i;
    }
    var c = (l.f & Fn) === 0 && !Jn && ft !== null && (Ha || (ft.f & Fn) !== 0), u = (l.f & Yr) === 0;
    La(l) && (c && (l.f |= Fn), Kl(l)), c && !u && (Yl(l), ui(l));
  }
  if (Vn?.has(e))
    return Vn.get(e);
  if ((e.f & Er) !== 0)
    throw e.v;
  return e.v;
}
function ui(e) {
  if (e.f |= Fn, e.deps !== null)
    for (const n of e.deps)
      (n.reactions ??= []).push(e), (n.f & en) !== 0 && (n.f & Fn) === 0 && (Yl(
        /** @type {Derived} */
        n
      ), ui(
        /** @type {Derived} */
        n
      ));
}
function di(e) {
  if (e.v === Wt) return !0;
  if (e.deps === null) return !1;
  for (const n of e.deps)
    if (Fr.has(n) || (n.f & en) !== 0 && di(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function on(e) {
  var n = Jn;
  try {
    return Jn = !0, e();
  } finally {
    Jn = n;
  }
}
const Mu = ["touchstart", "touchmove"];
function Au(e) {
  return Mu.includes(e);
}
const wa = Symbol("events"), fi = /* @__PURE__ */ new Set(), js = /* @__PURE__ */ new Set();
function Ru(e, n, r, a = {}) {
  function s(o) {
    if (a.capture || zs.call(n, o), !o.cancelBubble)
      return ur(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Xn(() => {
    n.addEventListener(e, s, a);
  }) : n.addEventListener(e, s, a), s;
}
function _t(e, n, r, a, s) {
  var o = { capture: a, passive: s }, l = Ru(e, n, r, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Pa(() => {
    n.removeEventListener(e, l, o);
  });
}
function Z(e, n, r) {
  (n[wa] ??= {})[e] = r;
}
function Ct(e) {
  for (var n = 0; n < e.length; n++)
    fi.add(e[n]);
  for (var r of js)
    r(e);
}
let qo = null;
function zs(e) {
  var n = this, r = (
    /** @type {Node} */
    n.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  qo = e;
  var l = 0, i = qo === e && e[wa];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      e[wa] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== n) {
    lc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = ft, h = it;
    Bn(null), lr(null);
    try {
      for (var v, m = []; o !== null && o !== n; ) {
        try {
          var _ = o[wa]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (y) {
          v ? m.push(y) : v = y;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let y of m)
          queueMicrotask(() => {
            throw y;
          });
        throw v;
      }
    } finally {
      e[wa] = n, delete e.currentTarget, Bn(d), lr(h);
    }
  }
}
const Pu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Cu(e) {
  return (
    /** @type {string} */
    Pu?.createHTML(e) ?? e
  );
}
function vi(e) {
  var n = bu("template");
  return n.innerHTML = Cu(e.replaceAll("<!>", "<!---->")), n.content;
}
function la(e, n) {
  var r = (
    /** @type {Effect} */
    it
  );
  r.nodes === null && (r.nodes = { start: e, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function P(e, n) {
  var r = (n & Nl) !== 0, a = (n & Hc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = vi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ hr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Jl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      la(i, c);
    } else
      la(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Lu(e, n, r = "svg") {
  var a = !e.startsWith("<!>"), s = (n & Nl) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        vi(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ hr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ hr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ hr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ hr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hr(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      la(d, h);
    } else
      la(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Ln(e, n) {
  return /* @__PURE__ */ Lu(e, n, "svg");
}
function Qt(e = "") {
  {
    var n = mr(e + "");
    return la(n, n), n;
  }
}
function Zn() {
  var e = document.createDocumentFragment(), n = document.createComment(""), r = mr();
  return e.append(n, r), la(n, r), e;
}
function w(e, n) {
  e !== null && e.before(
    /** @type {Node} */
    n
  );
}
let Fs = !0;
function C(e, n) {
  var r = n == null ? "" : typeof n == "object" ? `${n}` : n;
  r !== /** @type {any} */
  (e[Os] ??= e.nodeValue) && (e[Os] = r, e.nodeValue = `${r}`);
}
function Nu(e, n) {
  return Ou(e, n);
}
const Ia = /* @__PURE__ */ new Map();
function Ou(e, { target: n, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  gu();
  var c = void 0, u = yu(() => {
    var d = r ?? n.appendChild(mr());
    nu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        yt({});
        var _ = (
          /** @type {ComponentContext} */
          ln
        );
        o && (_.c = o), s && (a.$$events = s), Fs = l, c = e(m, a) || {}, Fs = !0, xt();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (m) => {
      for (var _ = 0; _ < m.length; _++) {
        var y = m[_];
        if (!h.has(y)) {
          h.add(y);
          var g = Au(y);
          for (const A of [n, document]) {
            var x = Ia.get(A);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Ia.set(A, x));
            var k = x.get(y);
            k === void 0 ? (A.addEventListener(y, zs, { passive: g }), x.set(y, 1)) : x.set(y, k + 1);
          }
        }
      }
    };
    return v(rs(fi)), js.add(v), () => {
      for (var m of h)
        for (const g of [n, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            Ia.get(g)
          ), y = (
            /** @type {number} */
            _.get(m)
          );
          --y == 0 ? (g.removeEventListener(m, zs), _.delete(m), _.size === 0 && Ia.delete(g)) : _.set(m, y);
        }
      js.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Iu.set(c, u), c;
}
let Iu = /* @__PURE__ */ new WeakMap();
class io {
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
  #r = /* @__PURE__ */ new Map();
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
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(n, r = !0) {
    this.anchor = n, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (n) => {
    if (this.#e.has(n)) {
      var r = (
        /** @type {Key} */
        this.#e.get(n)
      ), a = this.#r.get(r);
      if (a)
        Ja(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ja(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (kn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            lo(l, u), u.append(mr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            kn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), qr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (n) => {
    this.#e.delete(n);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (kn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, r) {
    var a = (
      /** @type {Batch} */
      ot
    ), s = $l();
    if (r && !this.#r.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = mr();
        o.append(l), this.#t.set(n, {
          effect: jn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          n,
          jn(() => r(this.anchor))
        );
    if (this.#e.set(a, n), s) {
      for (const [i, c] of this.#r)
        i === n ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === n ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function J(e, n, r = !1) {
  var a = new io(e), s = r ? Mr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ca(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Du = Symbol("NaN");
function qs(e, n, r) {
  var a = new io(e);
  Ca(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Du), a.ensure(s, r);
  });
}
function Gn(e, n) {
  return n;
}
function ju(e, n, r) {
  for (var a = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let h = n[i];
    qr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Bs(e, rs(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      mu(d), d.append(u), e.items.clear();
    }
    Bs(e, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Bs(e, n, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (a?.has(o)) {
      o.f |= sr;
      const l = document.createDocumentFragment();
      lo(o, l);
    } else
      kn(n[s], r);
  }
}
var Bo;
function ct(e, n, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (n & Ll) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(mr());
  }
  var d = null, h = /* @__PURE__ */ to(() => {
    var A = r();
    return (
      /** @type {V[]} */
      $s(A) ? A : A == null ? [] : rs(A)
    );
  }), v, m = /* @__PURE__ */ new Map(), _ = !0;
  function y(A) {
    (k.effect.f & Rn) === 0 && (k.pending.delete(A), k.fallback = d, zu(k, v, l, n, a), d !== null && (v.length === 0 ? (d.f & sr) === 0 ? Ja(d) : (d.f ^= sr, ya(d, null, l)) : qr(d, () => {
      d = null;
    })));
  }
  function g(A) {
    k.pending.delete(A);
  }
  var x = Ca(() => {
    v = /** @type {V[]} */
    t(h);
    for (var A = v.length, M = /* @__PURE__ */ new Set(), R = (
      /** @type {Batch} */
      ot
    ), L = $l(), K = 0; K < A; K += 1) {
      var D = v[K], z = a(D, K), B = _ ? null : i.get(z);
      B ? (B.v && sa(B.v, D), B.i && sa(B.i, K), L && R.unskip_effect(B.e)) : (B = Fu(
        i,
        _ ? l : Bo ??= mr(),
        D,
        z,
        K,
        s,
        n,
        r
      ), _ || (B.e.f |= sr), i.set(z, B)), M.add(z);
    }
    if (A === 0 && o && !d && (_ ? d = jn(() => o(l)) : (d = jn(() => o(Bo ??= mr())), d.f |= sr)), A > M.size && yc(), !_)
      if (m.set(R, M), L) {
        for (const [V, O] of i)
          M.has(V) || R.skip_effect(O.e);
        R.oncommit(y), R.ondiscard(g);
      } else
        y(R);
    t(h);
  }), k = { effect: x, items: i, pending: m, outrogroups: null, fallback: d };
  _ = !1;
}
function ga(e) {
  for (; e !== null && (e.f & qn) === 0; )
    e = e.next;
  return e;
}
function zu(e, n, r, a, s) {
  var o = (a & Nc) !== 0, l = n.length, i = e.items, c = ga(e.effect.first), u, d = null, h, v = [], m = [], _, y, g, x;
  if (o)
    for (x = 0; x < l; x += 1)
      _ = n[x], y = s(_, x), g = /** @type {EachItem} */
      i.get(y).e, (g.f & sr) === 0 && (g.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(g));
  for (x = 0; x < l; x += 1) {
    if (_ = n[x], y = s(_, x), g = /** @type {EachItem} */
    i.get(y).e, e.outrogroups !== null)
      for (const B of e.outrogroups)
        B.pending.delete(g), B.done.delete(g);
    if ((g.f & hn) !== 0 && (Ja(g), o && (g.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & sr) !== 0)
      if (g.f ^= sr, g === c)
        ya(g, null, r);
      else {
        var k = d ? d.next : c;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), kr(e, d, g), kr(e, g, k), ya(g, k, r), d = g, v = [], m = [], c = ga(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (v.length < m.length) {
          var A = m[0], M;
          d = A.prev;
          var R = v[0], L = v[v.length - 1];
          for (M = 0; M < v.length; M += 1)
            ya(v[M], A, r);
          for (M = 0; M < m.length; M += 1)
            u.delete(m[M]);
          kr(e, R.prev, L.next), kr(e, d, R), kr(e, L, A), c = A, d = L, x -= 1, v = [], m = [];
        } else
          u.delete(g), ya(g, c, r), kr(e, g.prev, g.next), kr(e, g, d === null ? e.effect.first : d.next), kr(e, d, g), d = g;
        continue;
      }
      for (v = [], m = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = ga(c.next);
      if (c === null)
        continue;
    }
    (g.f & sr) === 0 && v.push(g), d = g, c = ga(g.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups)
      B.pending.size === 0 && (Bs(e, rs(B.done)), e.outrogroups?.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (g of u)
        (g.f & hn) === 0 && K.push(g);
    for (; c !== null; )
      (c.f & hn) === 0 && c !== e.fallback && K.push(c), c = ga(c.next);
    var D = K.length;
    if (D > 0) {
      var z = (a & Ll) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < D; x += 1)
          K[x].nodes?.a?.measure();
        for (x = 0; x < D; x += 1)
          K[x].nodes?.a?.fix();
      }
      ju(e, K, z);
    }
  }
  o && Xn(() => {
    if (h !== void 0)
      for (g of h)
        g.nodes?.a?.apply();
  });
}
function Fu(e, n, r, a, s, o, l, i) {
  var c = (l & Cc) !== 0 ? (l & Oc) === 0 ? /* @__PURE__ */ fu(r, !1, !1) : Kr(r) : null, u = (l & Lc) !== 0 ? Kr(s) : null;
  return {
    v: c,
    i: u,
    e: jn(() => (o(n, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ya(e, n, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = n && (n.f & sr) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ra(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function kr(e, n, r) {
  n === null ? e.effect.first = r : n.next = r, r === null ? e.effect.last = n : r.prev = n;
}
function os(e, n, ...r) {
  var a = new io(e);
  Ca(() => {
    const s = n() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Mr);
}
const qu = () => performance.now(), pr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => qu(),
  tasks: /* @__PURE__ */ new Set()
};
function hi() {
  const e = pr.now();
  pr.tasks.forEach((n) => {
    n.c(e) || (pr.tasks.delete(n), n.f());
  }), pr.tasks.size !== 0 && pr.tick(hi);
}
function Bu(e) {
  let n;
  return pr.tasks.size === 0 && pr.tick(hi), {
    promise: new Promise((r) => {
      pr.tasks.add(n = { c: e, f: r });
    }),
    abort() {
      pr.tasks.delete(n);
    }
  };
}
function Da(e, n) {
  ur(() => {
    e.dispatchEvent(new CustomEvent(n));
  });
}
function Hu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const n = e.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Ho(e) {
  const n = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Hu(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const Ku = (e) => e;
function Yu(e, n, r) {
  var a = (
    /** @type {Effect} */
    it
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = n()(this.element, { from: o, to: l }, r?.());
        i = Za(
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
          var m = e.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var _ = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            v.transform = v.transform ? `${v.transform} ${_}` : _;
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
function ir(e, n, r, a) {
  var s = (e & Fc) !== 0, o = (e & qc) !== 0, l = s && o, i = (e & Bc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, h = n.style.overflow, v, m;
  function _() {
    return ur(() => u ??= r()(n, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var y = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || v?.abort(), v = Za(
        n,
        _(),
        m,
        1,
        () => {
          Da(n, "introstart");
        },
        () => {
          Da(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = h;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      n.inert = !0, m = Za(
        n,
        _(),
        v,
        0,
        () => {
          Da(n, "outrostart");
        },
        () => {
          Da(n, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      v?.abort(), m?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    it
  );
  if ((g.nodes.t ??= []).push(y), s && Fs) {
    var x = i;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        g.parent
      ); k && (k.f & Mr) !== 0; )
        for (; (k = k.parent) && (k.f & zn) === 0; )
          ;
      x = !k || (k.f & Yr) !== 0;
    }
    x && fa(() => {
      on(() => y.in());
    });
  }
}
function Za(e, n, r, a, s, o) {
  var l = a === 1;
  if (dc(n)) {
    var i, c = !1;
    return Xn(() => {
      if (!c) {
        var x = n({ direction: l ? "in" : "out" });
        i = Za(e, x, r, a, s, o);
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
  if (r?.deactivate(), !n?.duration && !n?.delay)
    return s(), o(), {
      abort: vn,
      deactivate: vn,
      reset: vn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: h, easing: v = Ku } = n;
  var m = [];
  if (l && r === void 0 && (h && h(0, 1), d)) {
    var _ = Ho(d(0, 1));
    m.push(_, _);
  }
  var y = () => 1 - a, g = e.animate(m, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, A = (
      /** @type {number} */
      n.duration * Math.abs(k)
    ), M = [];
    if (A > 0) {
      var R = !1;
      if (d)
        for (var L = Math.ceil(A / 16.666666666666668), K = 0; K <= L; K += 1) {
          var D = x + k * v(K / L), z = Ho(d(D, 1 - D));
          M.push(z), R ||= z.overflow === "hidden";
        }
      R && (e.style.overflow = "hidden"), y = () => {
        var B = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return x + k * v(B / A);
      }, h && Bu(() => {
        if (g.playState !== "running") return !1;
        var B = y();
        return h(B, 1 - B), !0;
      });
    }
    g = e.animate(M, { duration: A, fill: "forwards" }), g.onfinish = () => {
      y = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = vn);
    },
    deactivate: () => {
      o = vn;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => y()
  };
}
function Ht(e, n, r) {
  fa(() => {
    var a = on(() => n(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function pi(e) {
  var n, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (n = 0; n < s; n++) e[n] && (r = pi(e[n])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Uu() {
  for (var e, n, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (n = pi(e)) && (a && (a += " "), a += n);
  return a;
}
function co(e) {
  return typeof e == "object" ? Uu(e) : e ?? "";
}
const Ko = [...` 	
\r\f \v\uFEFF`];
function Wu(e, n, r) {
  var a = e == null ? "" : "" + e;
  if (n && (a = a ? a + " " + n : n), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ko.includes(a[l - 1])) && (i === a.length || Ko.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Yo(e, n = !1) {
  var r = n ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Gu(e, n) {
  if (n) {
    var r = "", a, s;
    return Array.isArray(n) ? (a = n[0], s = n[1]) : a = n, a && (r += Yo(a)), s && (r += Yo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, n, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Ls]
  );
  if (l !== r || l === void 0) {
    var i = Wu(r, a, o);
    i == null ? e.removeAttribute("class") : n ? e.className = i : e.setAttribute("class", i), e[Ls] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function vs(e, n = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    n[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Pt(e, n, r, a) {
  var s = (
    /** @type {any} */
    e[Ns]
  );
  if (s !== n) {
    var o = Gu(n, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Ns] = n;
  } else a && (Array.isArray(a) ? (vs(e, r?.[0], a[0]), vs(e, r?.[1], a[1], "important")) : vs(e, r, a));
  return a;
}
function xa(e, n, r = !1) {
  if (e.multiple) {
    if (n == null)
      return;
    if (!$s(n))
      return Uc();
    for (var a of e.options)
      a.selected = n.includes(Uo(a));
    return;
  }
  for (a of e.options) {
    var s = Uo(a);
    if (pu(s, n)) {
      a.selected = !0;
      return;
    }
  }
  (!r || n !== void 0) && (e.selectedIndex = -1);
}
function ja(e) {
  var n = new MutationObserver(() => {
    "__value" in e && xa(e, e.__value);
  });
  n.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Pa(() => {
    n.disconnect();
  });
}
function Uo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Xu = Symbol("is custom element"), Vu = Symbol("is html"), Ju = bc ? "progress" : "PROGRESS";
function Jr(e, n) {
  var r = uo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === n && (n !== 0 || e.nodeName !== Ju) || (e.value = n ?? "");
}
function Zu(e, n) {
  var r = uo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (e.checked = n);
}
function ge(e, n, r, a) {
  var s = uo(e);
  s[n] !== (s[n] = r) && (n === "loading" && (e[mc] = r), r == null ? e.removeAttribute(n) : typeof r != "string" && Qu(e).includes(n) ? e[n] = r : e.setAttribute(n, r));
}
function uo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Cl] ??= {
      [Xu]: e.nodeName.includes("-"),
      [Vu]: e.namespaceURI === Kc
    }
  );
}
var Wo = /* @__PURE__ */ new Map();
function Qu(e) {
  var n = e.getAttribute("is") || e.nodeName, r = Wo.get(n);
  if (r) return r;
  Wo.set(n, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = ic(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Al(s);
  }
  return r;
}
function gi(e, n, r = n) {
  var a = /* @__PURE__ */ new WeakSet();
  $c(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = hs(e) ? ps(o) : o, r(o), ot !== null && a.add(ot), await Rr(), o !== (o = n())) {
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
  on(n) == null && e.value && (r(hs(e) ? ps(e.value) : e.value), ot !== null && a.add(ot)), ss(() => {
    var s = n();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ot
      );
      if (a.has(o))
        return;
    }
    hs(e) && s === ps(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function hs(e) {
  var n = e.type;
  return n === "number" || n === "range";
}
function ps(e) {
  return e === "" ? null : +e;
}
class fo {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
  observe(n, r) {
    var a = this.#e.get(n) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(n, a), this.#l().observe(n, this.#t), () => {
      var s = this.#e.get(n);
      s.delete(r), s.size === 0 && (this.#e.delete(n), this.#r.unobserve(n));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (n) => {
        for (var r of n) {
          fo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var $u = /* @__PURE__ */ new fo({
  box: "border-box"
});
function Pr(e, n, r) {
  var a = $u.observe(e, () => r(e[n]));
  fa(() => (on(() => r(e[n])), a));
}
function gs(e, n) {
  return e === n || e?.[zr] === n;
}
function pn(e = {}, n, r, a) {
  var s = (
    /** @type {ComponentContext} */
    ln.r
  ), o = (
    /** @type {Effect} */
    it
  );
  return fa(() => {
    var l, i;
    return ss(() => {
      l = i, i = [], on(() => {
        gs(r(...i), e) || (n(e, ...i), l && gs(r(...l), e) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Cs; )
        c = c.parent;
      const u = () => {
        i && gs(r(...i), e) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function ed(e, n, r = n) {
  var a = e === "x", s = () => ur(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ss(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), fa(s), Pa(() => {
    removeEventListener("scroll", s);
  });
}
function mi(e, n) {
  Qc(window, ["resize"], () => ur(() => n(window[e])));
}
function ae(e, n, r, a) {
  var s = !0, o = (r & jc) !== 0, l = (r & zc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ta(
    /** @type {() => V} */
    a
  ), t(u)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = zr in e || gc in e;
    h = ea(e, n)?.set ?? (v && n in e ? (M) => e[n] = M : void 0);
  }
  var m, _ = !1;
  o ? [m, _] = Jc(() => (
    /** @type {V} */
    e[n]
  )) : m = /** @type {V} */
  e[n], m === void 0 && a !== void 0 && (m = d(), h && (Tc(), h(m)));
  var y;
  if (y = () => {
    var M = (
      /** @type {V} */
      e[n]
    );
    return M === void 0 ? d() : (c = !0, M);
  }, (r & Dc) === 0)
    return y;
  if (h) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, R) {
        return arguments.length > 0 ? ((!R || g || _) && h(R ? y() : M), M) : y();
      })
    );
  }
  var x = !1, k = ((r & Ic) !== 0 ? Ta : to)(() => (x = !1, y()));
  o && t(k);
  var A = (
    /** @type {Effect} */
    it
  );
  return (
    /** @type {() => V} */
    (function(M, R) {
      if (arguments.length > 0) {
        const L = R ? t(k) : o ? St(M) : M;
        return b(k, L), x = !0, i !== void 0 && (i = L), M;
      }
      return _r && x || (A.f & Rn) !== 0 ? k.v : t(k);
    })
  );
}
function Sn(e) {
  ln === null && _c(), Lt(() => {
    const n = on(e);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
const td = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(td);
function nd(e) {
  const n = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(a, String(o));
      else
        n.set(a, String(s));
  const r = n.toString();
  return r ? "?" + r : "";
}
async function ar(e, n = {}) {
  const r = await fetch(e + nd(n));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Cr(e, n) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function Go(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ot = {
  // --- reads
  photos: (e) => ar("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ar("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => ar("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, n) => ar("/api/triage/counts", { ...Go(e), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ar("/api/triage/files"),
  screen: (e, n = {}) => ar("/api/triage/screen", { name: e, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => ar("/api/triage/tree", { path: e }),
  page: (e, n, r = 500) => ar("/api/triage/page", { ...Go(e), limit: r, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ar("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, n) => Cr("/api/triage/rules/add", { ...e, at: n }),
  deleteRule: (e) => Cr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, n) => Cr("/api/triage/rules/move", { id: e, at: n }),
  override: (e, n) => Cr("/api/triage/override", { sha256: e, decision: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Cr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Cr("/api/reveal", { id: e }),
  revealOrigin: (e) => Cr("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), n = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return n;
  },
  rebuildStatus: () => ar("/api/triage/rebuild")
};
function rd() {
  let e = 0, n = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function ad(e, n) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), n);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Xo = ["B", "KB", "MB", "GB", "TB"];
function Cn(e) {
  let n = Number(e) || 0, r = 0;
  for (; n >= 1e3 && r < Xo.length - 1; )
    n /= 1e3, r++;
  return `${n < 10 && r > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Xo[r]}`;
}
function lt(e) {
  return (Number(e) || 0).toLocaleString();
}
function Tr(e, n = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: n === "long" ? "long" : "short",
    day: "numeric",
    month: n === "long" ? "long" : "short",
    year: "numeric"
  });
}
const sd = new Intl.DateTimeFormat(void 0, { month: "long" }), vo = new Intl.DateTimeFormat(void 0, { month: "short" }), od = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), bi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function ho(e) {
  const [n, r, a] = e.split("-").map(Number);
  return new Date(n, r - 1, a);
}
function ld(e) {
  return e ? { name: vo.format(ho(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function id(e, n) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = ho(e);
  return {
    month: vo.format(r),
    year: n ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: bi.format(r)
  };
}
function cd(e, n, r) {
  if (!e) return [["No date", ""]];
  const a = ho(e), s = e.slice(0, 4), o = od.format(a), l = bi.format(a);
  return n && r >= 164 ? [[(r >= 202 ? sd : vo).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const _i = "photos.days";
function ud() {
  return localStorage.getItem(_i) !== "off";
}
function dd(e) {
  return localStorage.setItem(_i, e ? "on" : "off"), e;
}
async function fr(e, n) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, n === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const Vo = 2e3, Dn = {
  status: () => fr(""),
  drives: () => fr("/drives"),
  shots: () => fr("/shots"),
  pick: () => fr("/pick", {}),
  scan: (e) => fr("/scan", e === void 0 ? {} : { source: e }),
  add: () => fr("/add", {}),
  stop: () => fr("/stop", {}),
  drop: () => fr("/drop", {}),
  choose: async (e, n) => {
    for (let r = 0; r < n.length; r += Vo)
      await fr("/choose", { [e]: n.slice(r, r + Vo) });
  }
}, Hs = (e) => `/api/import/t/${e.s}.webp`, fd = (e) => `/api/import/p/${e.s}.webp`, vd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Qa = (e) => vd[e.hint], wi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ks = (e) => e ? Tr(e) : "No reliable date";
function hd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const n = Math.round(e / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function ls(e, n = 46) {
  if (e.length <= n) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= n; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Ys = (e, n, r = n + "s") => `${lt(e)} ${e === 1 ? n : r}`, Us = (e, n) => [e && Ys(e, "photo"), n && Ys(n, "video")].filter(Boolean).join(" and "), Ws = "http://www.w3.org/2000/svg", Or = {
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
  ...Or,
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
}, pd = [
  { dark: "tint", light: "tintLight", base: Or },
  { dark: "sheet", light: "sheetLight", base: gr },
  { dark: "control", light: "controlLight", base: gr },
  { dark: "ink", light: "inkLight", base: gr },
  { dark: "tally", light: "tallyLight", base: gr },
  { dark: "tallyInk", light: "tallyInkLight", base: gr }
], Gs = /* @__PURE__ */ new Set();
let Wn = { ...gr };
function gd() {
  return Wn;
}
function ms(e) {
  Wn = _d(e), po();
  for (const n of Gs) n(Wn);
  return Wn;
}
function md(e) {
  return Gs.add(e), () => Gs.delete(e);
}
function ka(e, n) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : n;
}
function bd(e, n) {
  return !e || typeof e != "object" ? { ...n } : {
    r: $t(ka(e.r, n.r), 0, 255),
    g: $t(ka(e.g, n.g), 0, 255),
    b: $t(ka(e.b, n.b), 0, 255),
    a: $t(ka(e.a, n.a), 0, 1)
  };
}
function _d(e) {
  const n = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(gr))
    typeof s == "boolean" ? r[a] = n[a] === void 0 ? s : !!n[a] : typeof s == "object" ? r[a] = bd(n[a], s) : r[a] = ka(n[a], s);
  return r;
}
function On({ r: e, g: n, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(n)}, ${Math.round(r)}, ${Dt(a, 3)})`;
}
function Dt(e, n = 2) {
  const r = 10 ** n;
  return Math.round(e * r) / r;
}
function Jo(e, n) {
  const r = 0.4 + $t(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - $t(n, 0, 100) / 100) };
}
function Zo(e, n) {
  const r = (e - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? $t(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return $t(o ** (0.1 + $t(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const wd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function yd(e, n, r) {
  const a = $t(r.shapeRoundness, 2, 7), s = e / 2, o = n / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let m = 0; m <= u; m++) {
    const _ = m / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const h = [], v = (m, _, y, g) => {
    let x = Math.atan2(m, -_);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(g, y);
    k < 0 && (k += Math.PI * 2);
    const A = Dt(Zo(k, r), 3);
    h.push(`rgba(255, 255, 255, ${A}) ${Dt(x / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [m, _, y] of wd)
    for (let g = 0; g <= u; g++) {
      const [x, k] = d[y ? u - g : g];
      v(m * (i + x), _ * (c + k), m * x ** (a - 1), -_ * k ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Dt(Zo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function po() {
  const e = Wn, n = document.documentElement.style, r = Jo(e.refFresnelRange, e.refFresnelHardness), a = Jo(e.glareRange, e.glareHardness);
  n.setProperty("--glass-blur", `${Dt(e.blurRadius)}px`), n.setProperty("--glass-saturate", `${Dt(Math.max(e.saturation, 0))}%`), n.setProperty("--glass-tint-dark", On(e.tint)), n.setProperty("--glass-tint-light", On(e.tintLight)), n.setProperty("--glass-tint-sheet-dark", On(e.sheet)), n.setProperty("--glass-tint-sheet-light", On(e.sheetLight)), n.setProperty("--glass-ctl-dark", On(e.control)), n.setProperty("--glass-ctl-light", On(e.controlLight)), n.setProperty("--glass-text-dark", On(e.ink)), n.setProperty("--glass-text-light", On(e.inkLight)), n.setProperty("--glass-tint-tally-dark", On(e.tally)), n.setProperty("--glass-tint-tally-light", On(e.tallyLight)), n.setProperty("--glass-text-tally-dark", On(e.tallyInk)), n.setProperty("--glass-text-tally-light", On(e.tallyInkLight)), n.setProperty("--glass-tally-h", `${Dt(Math.max(e.tallyHeight, 0))}px`), n.setProperty("--header-top", `${Dt(Math.max(e.headerTop, 0))}px`), n.setProperty("--header-side", `${Dt(Math.max(e.headerSide, 0))}px`), n.setProperty("--page-top", `${Dt(Math.max(e.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${Dt(e.shadowX)}px ${Dt(-e.shadowY)}px ${Dt(e.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(Dt($t(e.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${Dt(e.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(Dt(Math.log2($t(e.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${Dt(r.width)}px`), n.setProperty("--glass-fresnel-blur", `${Dt(r.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Dt($t(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${Dt(a.width)}px`), n.setProperty("--glass-glare-blur", `${Dt(a.blur)}px`);
}
function $t(e, n, r) {
  return e < n ? n : e > r ? r : e;
}
function xd(e, n, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(n) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const kd = 0.75;
function Sd(e, n, r) {
  const a = e / 2, s = n / 2, o = $t(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, n) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, n) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, m) => xd(v - a, m - s, a, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const m = 1 - v / d, _ = Math.asin($t(m * m, 0, 1)), y = Math.asin($t(Math.sin(_) / c, 0, 1));
    h[v] = Math.tan(_ - y) * i;
  }
  return (v, m) => {
    const _ = Math.max(-u(v, m), kd);
    if (_ >= i) return null;
    const y = h[Math.round(_ / i * d)];
    if (y === 0) return null;
    const g = 0.75, x = u(v + g, m) - u(v - g, m), k = u(v, m + g) - u(v, m - g), A = Math.hypot(x, k);
    if (A === 0) return null;
    const M = -y / A;
    return { dx: x * M, dy: k * M };
  };
}
function Ed(e, n, r, a) {
  const s = Math.round(e * r), o = Math.round(n * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let m = 0;
  for (let y = 0; y < o; y++)
    for (let g = 0; g < s; g++) {
      const x = a((g + 0.5) / r, (y + 0.5) / r);
      if (!x) continue;
      const k = y * s + g;
      h[k] = x.dx, v[k] = x.dy;
      const A = Math.hypot(x.dx, x.dy);
      A > m && (m = A);
    }
  const _ = m > 0 ? 127 / m : 0;
  for (let y = 0; y < d; y++) {
    const g = y * 4;
    u[g] = 128 + $t(Math.round(h[y] * _), -127, 127), u[g + 1] = 128 + $t(Math.round(v[y] * _), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const bs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function _s(e, n, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Dt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${r}"/>`;
}
const Td = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Gr = null, Md = 0;
function Ad() {
  if (Gr) return Gr;
  const e = document.createElementNS(Ws, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Gr = document.createElementNS(Ws, "defs"), e.appendChild(Gr), document.body.appendChild(e), Gr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Td}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Gr;
}
function Kt(e) {
  const n = `glass-refract-${++Md}`, r = document.createElementNS(Ws, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ad().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    e.style.setProperty("--glass-pre", Wn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Wn.blurEdge ? d : "");
  }
  function v() {
    const M = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return M.endsWith("px") ? { ...Wn, shapeRadius: Number.parseFloat(M) } : Wn;
  }
  function m() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", yd(a, s, v()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const M = v(), R = Ed(a, s, o, Sd(a, s, M)), L = M.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + _s(R.scale * (1 + L), bs[0], "r") + _s(R.scale, bs[1], "g") + _s(R.scale * (1 - L), bs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${n}-${++l}`, d = `url(#${r.id})`, h();
    const K = getComputedStyle(e).backdropFilter.includes("url(");
    K || (d = "", h()), e.classList.toggle("bends", K), u = c.map((D) => Wn[D]).join(" ");
  }
  function y() {
    i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const g = new ResizeObserver(([M]) => {
    const R = M.borderBoxSize?.[0], L = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(M.contentRect.width), h: Math.round(M.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, m(), y());
  });
  g.observe(e);
  let x = null;
  function k() {
    x?.removeEventListener("change", k), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", k), y();
  }
  k();
  const A = md(() => {
    m(), c.map((M) => Wn[M]).join(" ") !== u ? y() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), A(), g.disconnect(), x.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Rd = /* @__PURE__ */ P('<h2 class="svelte-6fjrsh"> </h2>'), Pd = /* @__PURE__ */ P("<section><!> <!></section>");
function go(e, n) {
  let r = ae(n, "title", 3, ""), a = ae(n, "middle", 3, !1);
  var s = Pd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Rd(), h = f(d);
      j(() => C(h, r())), w(u, d);
    };
    J(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  os(c, () => n.children), Ht(s, (u) => Kt?.(u)), j(() => o = je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), w(e, s);
}
var Cd = /* @__PURE__ */ P('<span class="where svelte-7wjaef"> </span>'), Ld = /* @__PURE__ */ Ln('<path d="m15 25 6.5 6.5L34 18"></path>'), Nd = /* @__PURE__ */ Ln('<path d="M24 14v13M24 33.5v.1"></path>'), Od = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Id = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Dd = /* @__PURE__ */ P('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), jd = /* @__PURE__ */ P('<li class="dim svelte-7wjaef"> </li>'), zd = /* @__PURE__ */ P('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Fd = /* @__PURE__ */ P('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), qd = /* @__PURE__ */ P('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Bd(e, n) {
  yt(n, !0);
  const r = (i) => {
    var c = Cd(), u = f(c);
    j(
      (d) => {
        ge(c, "title", n.batch.source), C(u, d);
      },
      [() => ls(n.batch.source)]
    ), w(i, c);
  }, a = /* @__PURE__ */ I(() => n.batch.summary), s = /* @__PURE__ */ I(() => Object.values(t(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(t(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Us(t(a).photos, t(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      t(a).bytes && Cn(t(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      t(a).discarded && lt(t(a).discarded)
    ],
    [
      "Already in the library",
      t(a).library && lt(t(a).library)
    ],
    [
      "Turned down before",
      t(a).turned_down && lt(t(a).turned_down)
    ],
    [
      "Repeats of another here",
      t(a).repeats && lt(t(a).repeats)
    ],
    [
      `Not photos or videos (${t(o)})`,
      t(s) && lt(t(s))
    ]
  ].filter((i) => i[1]));
  go(e, {
    middle: !0,
    children: (i, c) => {
      var u = qd(), d = Je(u);
      let h;
      var v = p(f(d));
      {
        var m = (D) => {
          var z = Ld();
          w(D, z);
        }, _ = (D) => {
          var z = Nd();
          w(D, z);
        };
        J(v, (D) => {
          t(a).complete ? D(m) : D(_, -1);
        });
      }
      var y = p(d, 2);
      {
        var g = (D) => {
          var z = Od(), B = p(Je(z), 2), V = p(f(B));
          r(V), w(D, z);
        }, x = (D) => {
          var z = Id(), B = p(Je(z), 2), V = f(B);
          r(V), w(D, z);
        }, k = (D) => {
          var z = zd(), B = p(Je(z), 2), V = f(B), O = p(V);
          r(O);
          var U = p(O), ue = p(B, 2), de = f(ue);
          ct(de, 17, () => t(a).problems, (te) => te.name + te.why, (te, _e) => {
            var Ae = Dd(), se = f(Ae), me = f(se), Q = p(se, 2), ve = f(Q);
            j(() => {
              C(me, t(_e).name), C(ve, t(_e).why);
            }), w(te, Ae);
          });
          var ie = p(de, 2);
          {
            var fe = (te) => {
              var _e = jd(), Ae = f(_e);
              j((se) => C(Ae, `and ${se ?? ""} more`), [
                () => lt(t(a).problem_count - t(a).problems.length)
              ]), w(te, _e);
            };
            J(ie, (te) => {
              t(a).problem_count > t(a).problems.length && te(fe);
            });
          }
          j(
            (te) => {
              C(V, `${te ?? ""} in `), C(U, ` ${t(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ys(t(a).problem_count, "file")]
          ), w(D, z);
        };
        J(y, (D) => {
          t(a).complete ? D(g) : t(a).checked ? D(k, -1) : D(x, 1);
        });
      }
      var A = p(y, 2);
      ct(A, 21, () => t(l), ([D, z]) => D, (D, z) => {
        var B = /* @__PURE__ */ I(() => jr(t(z), 2));
        let V = () => t(B)[0], O = () => t(B)[1];
        var U = Fd(), ue = f(U), de = f(ue), ie = p(ue), fe = f(ie);
        j(() => {
          C(de, V()), C(fe, O());
        }), w(D, U);
      });
      var M = p(A, 2), R = f(M), L = p(R, 2), K = f(L);
      j(() => {
        h = je(d, 0, "mark svelte-7wjaef", null, h, { bad: !t(a).complete }), C(K, t(a).photos || t(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", R, function(...D) {
        n.onread?.apply(this, D);
      }), Z("click", L, () => {
        n.onread(), location.assign("/");
      }), w(i, u);
    },
    $$slots: { default: !0 }
  }), xt();
}
Ct(["click"]);
const Hd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function yi(e) {
  const n = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (n instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = ma(s), l = o.indexOf(n);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hd[e.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = ma(d)[ma(d).indexOf(n) + u];
    else if (d) {
      const h = ma(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...r.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], m = v ? ma(v) : [];
      i = m.find((_) => _.dataset.current === "true") ?? m[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ma(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ia(e, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function $a(e, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Kd = /* @__PURE__ */ P('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Yd = /* @__PURE__ */ P('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function xi(e, n) {
  yt(n, !0);
  let r = ae(n, "items", 19, () => []), a = ae(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  Lt(() => {
    b(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - t(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(n.y, window.innerHeight - t(s).offsetHeight - 8)), !0);
  }), Sn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return t(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      t(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = Yd();
  _t("pointerdown", an, (d) => t(s) && !t(s).contains(d.target) && a()()), _t("scroll", an, () => a()()), _t("blur", an, () => a()()), _t("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ct(c, 21, r, (d) => d.label, (d, h) => {
    var v = Kd(), m = f(v), _ = f(m);
    j(() => C(_, t(h).label)), Z("click", v, () => i(t(h))), w(d, v);
  }), pn(c, (d) => b(s, d), () => t(s)), Ht(c, (d) => Kt?.(d)), j(() => u = Pt(c, "", u, { left: `${t(o) ?? ""}px`, top: `${t(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    yi?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), ir(1, c, () => ia, () => ({ duration: 140 })), ir(2, c, () => ia, () => ({ duration: 90 })), w(e, c), xt();
}
Ct(["keydown", "contextmenu", "click"]);
var Ud = /* @__PURE__ */ P('<button class="menu svelte-boz1c"> </button>'), Wd = /* @__PURE__ */ P('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ws(e, n) {
  yt(n, !0);
  let r = ae(n, "no", 3, "Keep reviewing"), a = ae(n, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  Lt(() => {
    t(s).showModal(), t(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Wd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  os(u, () => n.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (g) => {
      var x = Ud(), k = f(x);
      j(() => C(k, r())), Z("click", x, function(...A) {
        n.onno?.apply(this, A);
      }), w(g, x);
    };
    J(h, (g) => {
      r() && g(v);
    });
  }
  var m = p(h, 2);
  let _;
  var y = f(m);
  Ht(o, (g) => Kt?.(g)), pn(o, (g) => b(s, g), () => t(s)), j(() => {
    ge(o, "aria-label", n.title), C(c, n.title), _ = je(m, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), C(y, n.yes);
  }), _t("cancel", o, (g) => {
    g.preventDefault(), n.onno();
  }), Z("click", o, (g) => g.target === t(s) && n.onno()), Z("keydown", o, (g) => g.stopPropagation()), Z("click", m, function(...g) {
    n.onyes?.apply(this, g);
  }), w(e, o), xt();
}
Ct(["click", "keydown"]);
const Lr = 236, Gd = 300, Qr = 6, Ka = 8, Xs = 12, Xd = 42, Qo = 58, ki = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Si(e) {
  const n = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    n.has(r.g) || n.set(r.g, { g: r.g, day: wi(r), items: [], twins: [] });
    const s = n.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...n.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Vd(e, n) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = $o(r, s, a, n)), s = [];
  }, l = Si(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: Qo, indices: u }), a += Qo;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Nr([h], n) < Lr * 0.8) {
        o();
        const _ = [[]];
        for (const g of d.items)
          Nr([{ unit: d, items: _.at(-1) }], n) <= Lr && _.push([]), _.at(-1).push(g);
        const y = Nr([{ unit: d, items: _[0] }], n);
        _.forEach((g, x) => {
          const k = x === _.length - 1;
          a = $o(r, [{ unit: d, items: g, first: !x, last: k }], a, n, y);
        });
        continue;
      }
      const v = Nr(s, n), m = Nr([...s, h], n);
      s.length && m < Lr && Lr / m > v / Lr && o(), s.push(h), Nr(s, n) <= Lr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const na = (e) => e.unit.items.length > 1;
function Ei(e, n) {
  return na(e) || na(n) ? Xs : Qr;
}
function Nr(e, n) {
  let r = n, a = 0;
  return e.forEach((s, o) => {
    r -= Qr * (s.items.length - 1) + (na(s) ? Ka * 2 : 0), o && (r -= Ei(e[o - 1], s));
    for (const l of s.items) a += ki(l);
  }), a ? r / a : 1 / 0;
}
function $o(e, n, r, a, s = 0) {
  const o = Nr(n, a), l = s ? Math.min(o, s) : o <= Gd ? o : Lr, i = Math.round(l), c = n.some(na), { first: u, last: d } = n[0], h = c && u ? Xd : 0, v = d ? Ka : Qr;
  c && e.at(-1)?.panels?.length === 0 && (r += Xs - Qr);
  const m = [], _ = [];
  let y = 0;
  n.forEach((x, k) => {
    k && (y += Ei(n[k - 1], x));
    const A = Math.round(y);
    if (na(x) && (y += Ka), x.items.forEach((M, R) => {
      R && (y += Qr);
      const L = Math.round(y);
      y += ki(M) * l, m.push({ index: M.index, twin: M.twin, x: L, y: h, w: Math.round(y) - L, h: i });
    }), na(x)) {
      y += Ka;
      const { g: M, size: R } = x.unit, L = s ? a : Math.round(y) - A;
      _.push({ g: M, size: R, x: A, w: L, h: h + i + v, label: u, last: d });
    }
  });
  const g = h + i + (c ? v : 0);
  return e.push({ top: r, height: g, tiles: m, panels: _ }), r + g + (c ? d ? Xs : 0 : Qr);
}
function Jd(e, n, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === n));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === n) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? n;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return n;
  const l = a[s].find((c) => c.index === n), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Zd(e, n, r) {
  let a = n;
  for (; e[a]?.g === e[n].g; ) a += r;
  if (!e[a]) return n;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function ys(e) {
  return e.reduce((n, r) => (r.score ?? -1e9) > (n.score ?? -1e9) ? r : n);
}
const Ya = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, n) => !e.old && (n.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, n, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Ti(e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    n.has(r.g) ? n.get(r.g).push(r) : n.set(r.g, [r]);
  return n;
}
const Qd = (e) => e.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function el(e, n, r, a = Ti(n)) {
  const s = n.filter((l) => Ya[e].has(l, a, r)), o = Si(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function $d(e) {
  try {
    const n = atob(e), r = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Mi(e) {
  try {
    const n = Uint8Array.from(atob(e), (O) => O.charCodeAt(0)), r = n[0] | n[1] << 8 | n[2] << 16, a = n[3] | n[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), m = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let _ = c ? 6 : 5, y = 0;
    const g = (O, U, ue) => {
      const de = [];
      for (let ie = 0; ie < U; ie++)
        for (let fe = ie ? 0 : 1; fe * U < O * (U - ie); fe++) {
          const te = n[_ + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          de.push((te / 7.5 - 1) * ue);
        }
      return de;
    }, x = g(v, m, i), k = g(3, 3, u * 1.25), A = g(3, 3, d * 1.25), M = v / m, R = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), L = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), K = document.createElement("canvas");
    K.width = R, K.height = L;
    const D = K.getContext("2d", { willReadFrequently: !0 }), z = D.createImageData(R, L), B = [], V = [];
    for (let O = 0, U = 0; O < L; O++)
      for (let ue = 0; ue < R; ue++, U += 4) {
        let de = s, ie = o, fe = l;
        for (let se = 0; se < v; se++) B[se] = Math.cos(Math.PI / R * (ue + 0.5) * se);
        for (let se = 0; se < m; se++) V[se] = Math.cos(Math.PI / L * (O + 0.5) * se);
        for (let se = 0, me = 0; se < m; se++)
          for (let Q = se ? 0 : 1; Q * m < v * (m - se); Q++, me++)
            de += x[me] * B[Q] * V[se] * 2;
        for (let se = 0, me = 0; se < 3; se++)
          for (let Q = se ? 0 : 1; Q < 3 - se; Q++, me++) {
            const ve = B[Q] * V[se] * 2;
            ie += k[me] * ve, fe += A[me] * ve;
          }
        const te = de - 2 / 3 * ie, _e = (3 * de - te + fe) / 2, Ae = _e - fe;
        z.data[U] = Math.max(0, Math.min(255, Math.round(255 * _e))), z.data[U + 1] = Math.max(0, Math.min(255, Math.round(255 * Ae))), z.data[U + 2] = Math.max(0, Math.min(255, Math.round(255 * te))), z.data[U + 3] = 255;
      }
    return D.putImageData(z, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var ef = /* @__PURE__ */ P("<span> </span>"), tf = /* @__PURE__ */ P('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), nf = /* @__PURE__ */ P('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function rf(e, n) {
  yt(n, !0);
  const r = /* @__PURE__ */ I(() => [
    n.best && "Best",
    Qa(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = nf();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  ct(c, 20, () => t(r), (m) => m, (m, _) => {
    var y = ef();
    let g;
    var x = f(y);
    j(
      (k) => {
        g = je(y, 1, "svelte-1q5l86f", null, g, k), C(x, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Qa(n.shot) })
      ]
    ), w(m, y);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (m) => {
      var _ = Qt("Discard");
      w(m, _);
    }, v = (m) => {
      var _ = tf(), y = Je(_), g = f(y);
      j(() => C(g, n.shot.old ? "Turned down before" : "Discarded")), w(m, _);
    };
    J(d, (m) => {
      n.kept ? m(h) : m(v, -1);
    });
  }
  j(
    (m, _) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), ge(a, "data-shot", n.shot.s), ge(a, "data-at", n.box.index), o = Pt(a, "", o, m), ge(l, "aria-label", n.shot.files[0]), ge(i, "src", _), ge(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Mi(n.shot.th)})` : null
      }),
      () => Hs(n.shot)
    ]
  ), Z("contextmenu", a, function(...m) {
    n.onmenu?.apply(this, m);
  }), Z("click", l, function(...m) {
    n.onopen?.apply(this, m);
  }), Z("click", u, function(...m) {
    n.onflip?.apply(this, m);
  }), w(e, a), xt();
}
Ct(["contextmenu", "click"]);
const Ai = "photos.theme", Ri = "dark";
function Pi() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ri;
}
function af() {
  const e = localStorage.getItem(Ai), n = e === "dark" || e === "light" ? e : Ri;
  return document.documentElement.dataset.theme = n, n;
}
function Ci(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ai, e), e;
}
var sf = /* @__PURE__ */ Ln('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), of = /* @__PURE__ */ Ln('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), lf = /* @__PURE__ */ P('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Vs(e, n) {
  yt(n, !0);
  let r = /* @__PURE__ */ X(St(Pi()));
  const a = /* @__PURE__ */ I(() => t(r) === "dark" ? "White background" : "Black background");
  var s = lf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = sf();
      w(u, d);
    }, c = (u) => {
      var d = of();
      w(u, d);
    };
    J(l, (u) => {
      t(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    ge(s, "title", t(a)), ge(s, "aria-label", t(a));
  }), Z("click", s, () => b(r, Ci(t(r) === "dark" ? "light" : "dark"), !0)), w(e, s), xt();
}
Ct(["click"]);
var cf = /* @__PURE__ */ P('<h1 class="svelte-1i8pk67">Add photos</h1>'), uf = /* @__PURE__ */ P('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Li(e, n) {
  yt(n, !0);
  let r = ae(n, "children", 3, void 0), a = ae(n, "wide", 3, !1), s = ae(n, "height", 15, 0);
  var o = uf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (g) => {
      var x = Zn(), k = Je(x);
      os(k, r), w(g, x);
    }, m = (g) => {
      var x = cf();
      w(g, x);
    };
    J(h, (g) => {
      r() ? g(v) : g(m, -1);
    });
  }
  var _ = p(d, 2), y = f(_);
  Vs(y, {}), Ht(i, (g) => Kt?.(g)), fa(() => Pr(i, "clientHeight", s)), j(() => l = je(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), w(e, o), xt();
}
Ct(["click"]);
var df = /* @__PURE__ */ P('<span class="hint svelte-nogjv9"> </span>'), ff = /* @__PURE__ */ P('<img alt="" decoding="sync" draggable="false"/>'), vf = /* @__PURE__ */ P('<figcaption class="svelte-nogjv9">New</figcaption>'), hf = /* @__PURE__ */ P('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pf = /* @__PURE__ */ P('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), gf = /* @__PURE__ */ P('<span class="best svelte-nogjv9">Best</span> ', 1), mf = /* @__PURE__ */ P('<span class="which svelte-nogjv9"><!> alike</span>'), bf = /* @__PURE__ */ P('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), _f = /* @__PURE__ */ P('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function wf(e, n) {
  yt(n, !0);
  const r = 15, a = /* @__PURE__ */ I(() => n.members[n.index]), s = /* @__PURE__ */ I(() => t(a).twin ?? n.group.find((H) => H.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const H = n.members.findIndex((Ee) => Ee.g === t(a).g), be = n.members.filter((Ee) => Ee.g === t(a).g).length, W = be > r ? n.index : H + Math.floor((be - 1) / 2), Pe = Math.max(0, Math.min(W - Math.floor(r / 2), n.members.length - r));
    return n.members.slice(Pe, Pe + r).map((Ee, xe) => ({ item: Ee, at: Pe + xe }));
  }), l = /* @__PURE__ */ I(() => n.members.map((H, be) => ({ item: H, at: be })).filter(({ item: H, at: be }) => Math.abs(be - n.index) < 2 || H.g === t(a).g && Math.abs(be - n.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(H) {
    if (!H.w || !H.h) return { w: t(i), h: t(c) };
    const be = Math.min(t(i) / H.w, t(c) / H.h);
    return { w: Math.round(H.w * be), h: Math.round(H.h * be) };
  }
  let d = /* @__PURE__ */ X(null);
  Lt(() => {
    t(d).showModal(), t(d).focus();
  });
  let h = /* @__PURE__ */ X(null);
  Lt(() => {
    n.index, t(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = _f(), m = f(v), _ = f(m), y = f(_), g = p(_, 2), x = f(g), k = p(g, 2);
  {
    var A = (H) => {
      var be = df(), W = f(be);
      j((Pe) => C(W, Pe), [() => Qa(t(a))]), w(H, be);
    }, M = /* @__PURE__ */ I(() => Qa(t(a)));
    J(k, (H) => {
      t(M) && H(A);
    });
  }
  var R = p(k, 4), L = f(R), K = p(R, 2);
  Ht(K, (H) => Kt?.(H));
  var D = p(m, 2), z = f(D);
  Ht(z, (H) => Kt?.(H));
  var B = p(z, 2);
  let V;
  var O = f(B);
  ct(O, 21, () => t(l), ({ item: H, at: be }) => H.s, (H, be) => {
    let W = () => t(be).item, Pe = () => t(be).at;
    const Ee = /* @__PURE__ */ I(() => u(W()));
    var xe = ff();
    let Le, Ue;
    j(
      (Xe, Ve) => {
        ge(xe, "src", Xe), Le = je(xe, 1, "svelte-nogjv9", null, Le, { now: Pe() === n.index }), Ue = Pt(xe, "", Ue, Ve);
      },
      [
        () => fd(W()),
        () => ({
          width: `${t(Ee).w ?? ""}px`,
          height: `${t(Ee).h ?? ""}px`,
          "background-image": `url(${Hs(W()) ?? ""})`
        })
      ]
    ), w(H, xe);
  });
  var U = p(O, 2);
  {
    var ue = (H) => {
      var be = vf();
      w(H, be);
    };
    J(U, (H) => {
      t(s) && H(ue);
    });
  }
  var de = p(B, 2);
  {
    var ie = (H) => {
      const be = /* @__PURE__ */ I(() => u(t(s)));
      var W = hf(), Pe = f(W), Ee = f(Pe);
      let xe;
      var Le = p(Pe, 2), Ue = f(Le);
      j(
        (Xe) => {
          ge(Ee, "src", `/d/${t(s).s ?? ""}.webp`), xe = Pt(Ee, "", xe, {
            width: `${t(be).w ?? ""}px`,
            height: `${t(be).h ?? ""}px`
          }), C(Ue, `Already in your library${Xe ?? ""}`);
        },
        [
          () => t(s).t ? `, ${Ks(t(s).t.slice(0, 10))}` : ""
        ]
      ), w(H, W);
    };
    J(de, (H) => {
      t(s) && H(ie);
    });
  }
  var fe = p(de, 2);
  Ht(fe, (H) => Kt?.(H));
  var te = p(D, 2), _e = f(te);
  ct(_e, 21, () => t(o), ({ item: H, at: be }) => H.s, (H, be) => {
    let W = () => t(be).item, Pe = () => t(be).at;
    var Ee = pf();
    let xe;
    var Le = f(Ee);
    j(
      (Ue) => {
        xe = je(Ee, 1, "small svelte-nogjv9", null, xe, {
          now: Pe() === n.index,
          out: !n.kept[W().s],
          linked: Pe() > 0 && n.members[Pe() - 1].g === W().g
        }), ge(Ee, "aria-label", W().files[0]), ge(Le, "src", Ue);
      },
      [() => Hs(W())]
    ), Z("click", Ee, () => n.ongo(Pe() - n.index)), w(H, Ee);
  }), pn(_e, (H) => b(h, H), () => t(h));
  var Ae = p(_e, 2), se = f(Ae);
  {
    var me = (H) => {
      var be = mf(), W = f(be);
      {
        var Pe = (xe) => {
          var Le = gf(), Ue = p(Je(Le));
          j(() => C(Ue, ` of ${n.group.length ?? ""}`)), w(xe, Le);
        }, Ee = (xe) => {
          var Le = Qt();
          j((Ue) => C(Le, `${Ue ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(t(a)) + 1]), w(xe, Le);
        };
        J(W, (xe) => {
          n.best ? xe(Pe) : xe(Ee, -1);
        });
      }
      w(H, be);
    };
    J(se, (H) => {
      n.group.length > 1 && H(me);
    });
  }
  var Q = p(se, 2);
  let ve;
  var ce = f(Q), we = p(Q, 2), Ce = f(we), Ne = p(Ce), ye = f(Ne), oe = p(we, 2);
  {
    var pe = (H) => {
      var be = bf();
      Z("click", be, function(...W) {
        n.onbest?.apply(this, W);
      }), w(H, be);
    };
    J(oe, (H) => {
      n.group.length > 1 && H(pe);
    });
  }
  Ht(Ae, (H) => Kt?.(H)), pn(v, (H) => b(d, H), () => t(d)), j(
    (H, be, W, Pe) => {
      ge(v, "aria-label", t(a).files[0]), C(y, H), C(x, `${be ?? ""}${W ?? ""} · ${Pe ?? ""}`), C(L, `${n.index + 1} of ${n.members.length ?? ""}`), z.disabled = n.index === 0, V = je(B, 1, "svelte-nogjv9", null, V, { out: !n.kept[t(a).s] }), fe.disabled = n.index === n.members.length - 1, ve = je(Q, 1, "state svelte-nogjv9", null, ve, { gone: !n.kept[t(a).s] }), C(ce, n.kept[t(a).s] ? "Keeping" : "Discarded"), C(Ce, `${n.kept[t(a).s] ? "Discard" : "Keep"} `), C(ye, n.kept[t(a).s] ? "X" : "K");
    },
    [
      () => Ks(wi(t(a))),
      () => t(a).sure ? t(a).t.slice(11, 16) + " · " : "",
      () => t(a).files.join(" + "),
      () => Cn(t(a).bytes)
    ]
  ), _t("cancel", v, (H) => {
    H.preventDefault(), n.onclose();
  }), _t("wheel", v, (H) => H.preventDefault()), Z("click", K, function(...H) {
    n.onclose?.apply(this, H);
  }), Z("click", z, () => n.ongo(-1)), Pr(O, "clientWidth", (H) => b(i, H)), Pr(O, "clientHeight", (H) => b(c, H)), Z("click", fe, () => n.ongo(1)), Z("click", we, function(...H) {
    n.onflip?.apply(this, H);
  }), w(e, v), xt();
}
Ct(["click"]);
var yf = /* @__PURE__ */ P('<button> <span class="size svelte-1bn1j5r"> </span></button>'), xf = /* @__PURE__ */ P('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), kf = /* @__PURE__ */ P('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Sf = /* @__PURE__ */ P("<div><!></div>"), Ef = /* @__PURE__ */ P('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Tf = /* @__PURE__ */ P('<div class="row svelte-1bn1j5r"><!> <!></div>'), Mf = /* @__PURE__ */ P('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Af = /* @__PURE__ */ P('<p class="empty svelte-1bn1j5r"> </p>'), Rf = /* @__PURE__ */ P('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Pf = /* @__PURE__ */ P('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), tl = /* @__PURE__ */ P("<li> </li>"), Cf = /* @__PURE__ */ P('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Lf = /* @__PURE__ */ P("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Nf = /* @__PURE__ */ P('<kbd class="svelte-1bn1j5r"> </kbd>'), Of = /* @__PURE__ */ P('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), If = /* @__PURE__ */ P('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Df = /* @__PURE__ */ P('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function jf(e, n) {
  yt(n, !0);
  let r = ae(n, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(St({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X("all"), u = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), v = !1, m = /* @__PURE__ */ X(!1), _ = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), y = /* @__PURE__ */ X([]), g = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ X(0), k = /* @__PURE__ */ X(0), A = /* @__PURE__ */ X(800), M = /* @__PURE__ */ X(56);
  const R = /* @__PURE__ */ I(() => Ti(t(s))), L = /* @__PURE__ */ I(() => new Set([...t(R).values()].filter((N) => N.length > 1).map((N) => ys(N).s))), K = /* @__PURE__ */ I(() => Vd(t(u), t(x))), D = /* @__PURE__ */ I(() => t(K).rows.filter((N) => N.top + N.height > t(k) - a && N.top < t(k) + t(A) + a)), z = /* @__PURE__ */ I(() => {
    const N = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const F of t(s))
      t(o)[F.s] ? (N.keeping += 1, N.bytes += F.bytes, F.k === "video" && (N.videos += 1)) : F.old || (N.discarding += 1);
    return N;
  }), B = /* @__PURE__ */ I(() => Us(t(z).keeping - t(z).videos, t(z).videos)), V = /* @__PURE__ */ I(() => Object.keys(Ya).map((N) => [
    N,
    t(s).reduce((F, T) => F + (Ya[N].has(T, t(R), t(o)) ? 1 : 0), 0)
  ]));
  async function O() {
    try {
      b(s, Qd((await Dn.shots()).shots)), b(o, Object.fromEntries(t(s).map((N) => [N.s, N.keep])), !0), t(l) ? b(u, el(t(c), t(s), t(o))) : await ie(ue.view ?? t(c)), b(l, !0);
    } catch (N) {
      b(i, N.message, !0);
    }
  }
  const U = "photos.import.places";
  let ue = {};
  const de = () => {
    t(l) && (ue = {
      ...ue,
      of: n.batch.created_at,
      view: t(c),
      [t(c)]: scrollY
    }, sessionStorage.setItem(U, JSON.stringify(ue)));
  };
  Sn(() => {
    const N = JSON.parse(sessionStorage.getItem(U) ?? "{}");
    N.of === n.batch.created_at && (ue = N), O();
  });
  async function ie(N) {
    de();
    const F = N === t(c) && t(l) ? 0 : ue[N] ?? 0;
    b(c, N, !0), b(u, el(N, t(s), t(o), t(R))), b(d, 0), b(h, v = !1, !0), await Rr(), scrollTo(0, F);
  }
  let fe = Promise.resolve();
  function te(N) {
    for (const [F, T] of N) t(o)[F] = T;
    fe = fe.then(async () => {
      try {
        for (const F of [!0, !1]) {
          const T = N.filter((G) => G[1] === F).map((G) => G[0]);
          T.length && await Dn.choose(F ? "keep" : "discard", T);
        }
        b(i, "");
      } catch (F) {
        await O(), b(i, `That was not saved. ${F.message}`);
      }
    });
  }
  function _e(N) {
    const F = N.filter(([T, G]) => t(o)[T.s] !== G).map(([T, G]) => [T.s, G]);
    return F.length ? (b(y, [
      ...t(y),
      F.map(([T, G]) => [T, !G])
    ]), te(F), !0) : !1;
  }
  function Ae() {
    const N = t(y).at(-1);
    if (!N) return;
    b(y, t(y).slice(0, -1)), te(N);
    const F = t(u).findIndex((T) => T.s === N[0][0]);
    F >= 0 && ce(F);
  }
  const se = (N, F) => _e(t(R).get(N).map((T) => [T, F]));
  function me(N) {
    const F = ys(t(R).get(N));
    _e(t(R).get(N).map((T) => [T, T === F])), t(m) && t(u).includes(F) && ce(t(u).indexOf(F));
  }
  function Q(N) {
    b(d, N, !0), v = b(m, !0);
  }
  function ve(N) {
    const F = [
      { label: "Open", run: () => Q(t(u).indexOf(N)) },
      {
        label: t(o)[N.s] ? "Discard" : "Keep",
        run: () => _e([[N, !t(o)[N.s]]])
      }
    ];
    return t(R).get(N.g).length < 2 ? F : [
      ...F,
      {
        label: "Keep only the best alike",
        run: () => me(N.g)
      },
      { label: "Keep all alike", run: () => se(N.g, !0) },
      { label: "Discard all alike", run: () => se(N.g, !1) }
    ];
  }
  async function ce(N) {
    b(d, Math.min(Math.max(N, 0), t(u).length - 1), !0), b(h, v = !0, !0), t(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Rr();
    const F = we(t(d));
    if (!F) return;
    const T = t(M) + 30;
    F.top < scrollY ? scrollTo({ top: F.top - 12 }) : F.top + F.height + T > scrollY + innerHeight - 90 && scrollTo({ top: F.top + F.height + T - innerHeight + 90 });
  }
  const we = (N) => t(K).rows.find((F) => F.tiles?.some((T) => T.index === N));
  function Ce() {
    const N = we(t(d)), F = N && N.top + t(M) + 30 - scrollY;
    return v && N && F + N.height > t(M) && F < innerHeight;
  }
  function Ne(N) {
    if (!N.movementX && !N.movementY) return;
    const F = N.target.closest("[data-shot]");
    F && (b(d, Number(F.dataset.at), !0), v = !0, b(h, !1));
  }
  function ye(N) {
    if (t(_) || t(g) || !t(u).length || N.altKey || N.metaKey) return;
    const F = N.key.length === 1 ? N.key.toLowerCase() : N.key, T = t(u)[t(d)];
    if (N.ctrlKey) {
      if (F !== "z") return;
      Ae();
    } else if (F === "Escape") b(m, !1);
    else if (F === "?") b(_, "keys");
    else if (F === "u") Ae();
    else {
      if ((F === "Enter" || F === " ") && N.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (oe.has(F)) {
        if (!t(m) && !Ce()) ce(H());
        else if (t(m) && (F === "ArrowUp" || F === "ArrowDown"))
          ce(Zd(t(u), t(d), F === "ArrowDown" ? 1 : -1));
        else if (F.startsWith("Arrow")) ce(Jd(t(K).rows, t(d), F));
        else if (F === "Enter" || F === " ")
          b(m, !t(m)), b(h, !0);
        else if (F === "a") se(T.g, !0);
        else if (F === "b") me(T.g);
        else if (F === "k") _e([[T, !0]]);
        else if ((F === "x" || F === "Delete") && N.shiftKey) se(T.g, !1);
        else if (F === "x" || F === "Delete") {
          const G = t(o)[T.s];
          _e([[T, !G]]), G && t(m) && ce(t(d) + 1);
        }
      } else return;
    }
    !t(m) && !N.ctrlKey && F.length === 1 && b(h, v, !0), N.preventDefault();
  }
  const oe = /* @__PURE__ */ new Set([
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
  function pe(N) {
    const F = N.filter((T) => t(u)[T].k === "video").length;
    return Us(N.length - F, F);
  }
  function H() {
    return t(K).rows.find((F) => F.tiles?.some((T) => T.index !== void 0) && F.top >= scrollY)?.tiles.find((F) => F.index !== void 0).index ?? 0;
  }
  function be(N) {
    const F = t(R).get(N.g), T = F.filter((ke) => t(o)[ke.s]), G = N.size < F.length ? `${N.size} of ${F.length} alike` : `${F.length} alike`;
    return {
      several: F.length > 1,
      says: F.length > 1 ? G : "Like one you have",
      twin: F.length > 1 && F.some((ke) => ke.twin) ? "and like one you have" : "",
      keeping: T.length < F.length ? `keeping ${T.length ? lt(T.length) : "none"}` : "",
      best: T.length === 1 && T[0] === ys(F),
      all: T.length === F.length,
      none: !T.length
    };
  }
  var W = Df();
  _t("keydown", an, ye), _t("pagehide", an, de);
  var Pe = Je(W);
  Li(Pe, {
    wide: !0,
    get height() {
      return t(M);
    },
    set height(N) {
      b(M, N, !0);
    },
    children: (N, F) => {
      var T = Zn(), G = Je(T);
      ct(G, 17, () => t(V), ([ke, Te]) => ke, (ke, Te) => {
        var Oe = /* @__PURE__ */ I(() => jr(t(Te), 2));
        let Fe = () => t(Oe)[0], ee = () => t(Oe)[1];
        var Me = Zn(), Qe = Je(Me);
        {
          var qe = (Re) => {
            var Ie = yf();
            let We;
            var $e = f(Ie), et = p($e), ze = f(et);
            j(
              (Be) => {
                We = je(Ie, 1, "menu", null, We, { on: t(c) === Fe() }), ge(Ie, "aria-pressed", t(c) === Fe()), C($e, `${Ya[Fe()].label ?? ""} `), C(ze, Be);
              },
              [() => lt(ee())]
            ), Z("click", Ie, () => ie(Fe())), w(Re, Ie);
          };
          J(Qe, (Re) => {
            (ee() || Fe() === "all" || Fe() === t(c)) && Re(qe);
          });
        }
        w(ke, Me);
      }), w(N, T);
    },
    $$slots: { default: !0 }
  });
  var Ee = p(Pe, 2);
  let xe;
  var Le = f(Ee);
  let Ue;
  ct(Le, 21, () => t(D), (N) => N.top, (N, F) => {
    var T = Zn(), G = Je(T);
    {
      var ke = (Oe) => {
        var Fe = Tf();
        let ee;
        var Me = f(Fe);
        ct(Me, 17, () => t(F).panels, (qe) => qe.x, (qe, Re) => {
          var Ie = Sf();
          let We, $e;
          var et = f(Ie);
          {
            var ze = (Be) => {
              const Ye = /* @__PURE__ */ I(() => be(t(Re)));
              var bt = kf(), Mt = Je(bt), Et = f(Mt), Ft = f(Et), Vt = p(Et, 2);
              {
                var tn = (Tt) => {
                  var At = Qt();
                  j((ne) => C(At, ne), [
                    () => [t(Ye).twin, t(Ye).keeping].filter(Boolean).join(", ")
                  ]), w(Tt, At);
                };
                J(Vt, (Tt) => {
                  t(Re).w > 480 && Tt(tn);
                });
              }
              var kt = p(Mt, 2);
              {
                var Yt = (Tt) => {
                  var At = xf(), ne = Je(At), De = p(ne, 2), Ke = p(De, 2);
                  j(() => {
                    ne.disabled = t(Ye).best, De.disabled = t(Ye).all, Ke.disabled = t(Ye).none;
                  }), Z("click", ne, () => me(t(Re).g)), Z("click", De, () => se(t(Re).g, !0)), Z("click", Ke, () => se(t(Re).g, !1)), w(Tt, At);
                };
                J(kt, (Tt) => {
                  t(Ye).several && Tt(Yt);
                });
              }
              j(() => C(Ft, t(Ye).says)), w(Be, bt);
            };
            J(et, (Be) => {
              t(Re).label && Be(ze);
            });
          }
          j(() => {
            We = je(Ie, 1, "panel svelte-1bn1j5r", null, We, { first: t(Re).label, last: t(Re).last }), $e = Pt(Ie, "", $e, {
              left: `${t(Re).x ?? ""}px`,
              width: `${t(Re).w ?? ""}px`,
              height: `${t(Re).h ?? ""}px`
            });
          }), w(qe, Ie);
        });
        var Qe = p(Me, 2);
        ct(Qe, 17, () => t(F).tiles, (qe) => qe.twin ? `twin ${qe.x}` : t(u)[qe.index].s, (qe, Re) => {
          var Ie = Zn(), We = Je(Ie);
          {
            var $e = (ze) => {
              var Be = Ef();
              let Ye;
              var bt = f(Be);
              j(() => {
                Ye = Pt(Be, "", Ye, {
                  left: `${t(Re).x ?? ""}px`,
                  top: `${t(Re).y ?? ""}px`,
                  width: `${t(Re).w ?? ""}px`,
                  height: `${t(Re).h ?? ""}px`
                }), ge(bt, "src", `/t/${t(Re).twin.s ?? ""}.webp`);
              }), w(ze, Be);
            }, et = (ze) => {
              const Be = /* @__PURE__ */ I(() => t(u)[t(Re).index]);
              {
                let Ye = /* @__PURE__ */ I(() => t(L).has(t(Be).s)), bt = /* @__PURE__ */ I(() => t(h) && t(d) === t(Re).index);
                rf(ze, {
                  get shot() {
                    return t(Be);
                  },
                  get box() {
                    return t(Re);
                  },
                  get kept() {
                    return t(o)[t(Be).s];
                  },
                  get best() {
                    return t(Ye);
                  },
                  get focused() {
                    return t(bt);
                  },
                  onopen: () => Q(t(Re).index),
                  onflip: () => _e([[t(Be), !t(o)[t(Be).s]]]),
                  onmenu: (Mt) => {
                    Mt.preventDefault(), b(d, t(Re).index, !0), b(g, { x: Mt.clientX, y: Mt.clientY, shot: t(Be) });
                  }
                });
              }
            };
            J(We, (ze) => {
              t(Re).twin ? ze($e) : ze(et, -1);
            });
          }
          w(qe, Ie);
        }), j(() => ee = Pt(Fe, "", ee, {
          top: `${t(F).top ?? ""}px`,
          height: `${t(F).height ?? ""}px`
        })), w(Oe, Fe);
      }, Te = (Oe) => {
        var Fe = Mf();
        let ee;
        var Me = f(Fe), Qe = p(Me), qe = f(Qe);
        j(
          (Re, Ie) => {
            ee = Pt(Fe, "", ee, { top: `${t(F).top ?? ""}px` }), C(Me, `${Re ?? ""} `), C(qe, Ie);
          },
          [
            () => Ks(t(F).day),
            () => pe(t(F).indices)
          ]
        ), w(Oe, Fe);
      };
      J(G, (Oe) => {
        t(F).tiles ? Oe(ke) : Oe(Te, -1);
      });
    }
    w(N, T);
  });
  var Xe = p(Le, 2);
  {
    var Ve = (N) => {
      var F = Af(), T = f(F);
      j(() => C(T, t(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(N, F);
    };
    J(Xe, (N) => {
      t(l) && !t(u).length && N(Ve);
    });
  }
  var Ge = p(Ee, 2);
  {
    var dt = (N) => {
      var F = Pf(), T = f(F);
      {
        var G = (ze) => {
          var Be = Rf(), Ye = f(Be);
          j(() => C(Ye, t(i) || r())), w(ze, Be);
        };
        J(T, (ze) => {
          (t(i) || r()) && ze(G);
        });
      }
      var ke = p(T, 2), Te = f(ke);
      let Oe;
      var Fe = p(f(Te)), ee = f(Fe), Me = p(Fe, 4);
      let Qe;
      var qe = f(Me), Re = p(Te, 2), Ie = p(Re, 2), We = p(Ie, 2), $e = p(We, 2), et = f($e);
      Ht(ke, (ze) => Kt?.(ze)), j(
        (ze, Be, Ye) => {
          Oe = Pt(Te, "", Oe, ze), C(ee, Be), Qe = je(Me, 1, "svelte-1bn1j5r", null, Qe, { some: t(z).discarding }), C(qe, Ye), We.disabled = !t(y).length, $e.disabled = !t(l), C(et, t(B) ? `Add ${t(B)}` : "Finish");
        },
        [
          () => ({ "--digits": `${lt(t(s).length).length ?? ""}ch` }),
          () => lt(t(z).keeping),
          () => lt(t(z).discarding)
        ]
      ), Z("click", Re, () => b(_, "cancel")), Z("click", Ie, () => b(_, "keys")), Z("click", We, Ae), Z("click", $e, () => b(_, "add")), w(N, F);
    };
    J(Ge, (N) => {
      (t(l) || t(i)) && N(dt);
    });
  }
  var wt = p(Ge, 2);
  {
    var pt = (N) => {
      {
        let F = /* @__PURE__ */ I(() => ve(t(g).shot));
        xi(N, {
          get x() {
            return t(g).x;
          },
          get y() {
            return t(g).y;
          },
          get items() {
            return t(F);
          },
          onclose: () => b(g, null)
        });
      }
    };
    J(wt, (N) => {
      t(g) && N(pt);
    });
  }
  var rt = p(wt, 2);
  {
    var at = (N) => {
      const F = /* @__PURE__ */ I(() => t(R).get(t(u)[t(d)].g));
      {
        let T = /* @__PURE__ */ I(() => t(L).has(t(u)[t(d)].s));
        wf(N, {
          get members() {
            return t(u);
          },
          get index() {
            return t(d);
          },
          get kept() {
            return t(o);
          },
          get best() {
            return t(T);
          },
          get group() {
            return t(F);
          },
          ongo: (G) => ce(t(d) + G),
          onflip: () => _e([
            [
              t(u)[t(d)],
              !t(o)[t(u)[t(d)].s]
            ]
          ]),
          onbest: () => me(t(u)[t(d)].g),
          onclose: () => b(m, !1)
        });
      }
    };
    J(rt, (N) => {
      t(m) && t(u)[t(d)] && N(at);
    });
  }
  var ut = p(rt, 2);
  {
    var st = (N) => {
      {
        let F = /* @__PURE__ */ I(() => t(B) ? `Add ${t(B)}?` : "Finish without adding any?"), T = /* @__PURE__ */ I(() => t(B) ? `Add ${t(B)}` : "Finish");
        ws(N, {
          get title() {
            return t(F);
          },
          get yes() {
            return t(T);
          },
          onno: () => b(_, ""),
          onyes: async () => {
            b(_, ""), await fe, n.onadd();
          },
          children: (G, ke) => {
            var Te = Cf(), Oe = f(Te);
            {
              var Fe = (Ie) => {
                var We = tl(), $e = f(We);
                j((et) => C($e, `${et ?? ""} will be copied into the library.`), [() => Cn(t(z).bytes)]), w(Ie, We);
              };
              J(Oe, (Ie) => {
                t(B) && Ie(Fe);
              });
            }
            var ee = p(Oe, 2);
            {
              var Me = (Ie) => {
                var We = tl(), $e = f(We);
                j((et) => C($e, `The ${et ?? ""} discarded will be remembered as turned down.`), [() => lt(t(z).discarding)]), w(Ie, We);
              };
              J(ee, (Ie) => {
                t(z).discarding && Ie(Me);
              });
            }
            var Qe = p(ee, 2), qe = p(f(Qe)), Re = f(qe);
            j(
              (Ie) => {
                ge(qe, "title", n.batch.source), C(Re, Ie);
              },
              [() => ls(n.batch.source)]
            ), w(G, Te);
          },
          $$slots: { default: !0 }
        });
      }
    }, tt = (N) => {
      ws(N, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(_, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (F, T) => {
          var G = Lf();
          w(F, G);
        },
        $$slots: { default: !0 }
      });
    }, nt = (N) => {
      ws(N, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(_, ""),
        onyes: () => b(_, ""),
        children: (F, T) => {
          var G = If(), ke = Je(G);
          ct(
            ke,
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
            ([Te, Oe]) => Te,
            (Te, Oe) => {
              var Fe = /* @__PURE__ */ I(() => jr(Oe, 2));
              let ee = () => t(Fe)[0], Me = () => t(Fe)[1];
              var Qe = Of(), qe = Je(Qe);
              ct(qe, 20, () => ee().split(" "), (We) => We, (We, $e) => {
                var et = Nf(), ze = f(et);
                j(() => C(ze, $e)), w(We, et);
              });
              var Re = p(qe, 2), Ie = f(Re);
              j(() => C(Ie, Me())), w(Te, Qe);
            }
          ), w(F, G);
        },
        $$slots: { default: !0 }
      });
    };
    J(ut, (N) => {
      t(_) === "add" ? N(st) : t(_) === "cancel" ? N(tt, 1) : t(_) === "keys" && N(nt, 2);
    });
  }
  j(() => {
    xe = Pt(Ee, "", xe, { "padding-top": `${t(M) + 30}px` }), Ue = Pt(Le, "", Ue, { height: `${t(K).height ?? ""}px` });
  }), ed("y", () => t(k), (N) => b(k, N, !0)), mi("innerHeight", (N) => b(A, N, !0)), Z("pointermove", Le, Ne), Pr(Le, "clientWidth", (N) => b(x, N)), w(e, W), xt();
}
Ct(["click", "pointermove"]);
var zf = /* @__PURE__ */ P('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Ff = /* @__PURE__ */ P('<div class="drive none svelte-n43wxv"> </div>'), qf = /* @__PURE__ */ P('<p class="error svelte-n43wxv" role="alert"> </p>'), Bf = /* @__PURE__ */ P(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Hf(e, n) {
  yt(n, !0);
  let r = ae(n, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
  async function u() {
    b(s, (await Dn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Sn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const v = (await Dn.pick()).path;
      v && (b(a, v, !0), await Rr(), t(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      b(i, v.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function h(v) {
    b(l, v, !0), b(i, ""), await n.onscan(v), b(l, "");
  }
  go(e, {
    title: "Where are the new photos?",
    children: (v, m) => {
      var _ = Bf(), y = p(Je(_), 2);
      ct(
        y,
        17,
        () => t(s) ?? [],
        (B) => B.path,
        (B, V) => {
          var O = zf(), U = p(f(O), 2), ue = f(U), de = f(ue), ie = p(ue, 2), fe = f(ie), te = p(U, 2), _e = f(te);
          j(
            (Ae, se) => {
              O.disabled = !!t(l), ge(O, "title", t(V).path), C(de, t(V).label || "Card"), C(fe, `${Ae ?? ""} · ${se ?? ""} on it`), C(_e, t(l) === t(V).path ? "Starting…" : "Find new photos");
            },
            [
              () => ls(t(V).path, 40),
              () => Cn(t(V).used)
            ]
          ), Z("click", O, () => h(t(V).path)), w(B, O);
        },
        (B) => {
          var V = Ff(), O = f(V);
          j(() => C(O, t(s) ? "Put a card in and it will show up here." : "")), w(B, V);
        }
      );
      var g = p(y, 2), x = p(f(g), 2), k = f(x);
      Bl(k);
      var A = p(k, 2), M = f(A), R = p(A, 2);
      let L;
      var K = f(R);
      pn(R, (B) => b(c, B), () => t(c));
      var D = p(g, 2);
      {
        var z = (B) => {
          var V = qf(), O = f(V);
          j(() => C(O, t(i) || r())), w(B, V);
        };
        J(D, (B) => {
          (t(i) || r()) && B(z);
        });
      }
      j(
        (B, V) => {
          ge(k, "title", t(a)), A.disabled = t(o), C(M, t(o) ? "Choosing…" : "Choose…"), L = je(R, 1, "menu", null, L, B), R.disabled = V, C(K, t(l) && t(l) === t(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: t(a).trim() }),
          () => !t(a).trim() || !!t(l)
        ]
      ), _t("submit", g, (B) => {
        B.preventDefault(), h(t(a));
      }), gi(k, () => t(a), (B) => b(a, B)), Z("click", A, d), w(v, _);
    },
    $$slots: { default: !0 }
  }), xt();
}
Ct(["click"]);
var Kf = /* @__PURE__ */ P('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Yf = /* @__PURE__ */ Ln('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Uf = /* @__PURE__ */ P('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Wf = /* @__PURE__ */ P('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Gf = /* @__PURE__ */ P('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Xf = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Vf = /* @__PURE__ */ P('<button class="menu">Cancel import</button>'), Jf = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Zf = /* @__PURE__ */ P('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Qf = /* @__PURE__ */ P('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function $f(e, n) {
  yt(n, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ I(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => t(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => t(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ I(() => t(l) ? t(o).indexOf(t(l).step) : 0), c = /* @__PURE__ */ I(() => t(l)?.step === "reading" || t(l)?.step === "copying"), u = (_) => t(c) ? Cn(_) : lt(_), d = /* @__PURE__ */ I(() => t(l)?.total ? Math.min(t(l).done / t(l).total, 1) : null), h = /* @__PURE__ */ I(() => t(d) > 0.05 ? hd(t(l).left) : ""), v = /* @__PURE__ */ I(() => a.filter(([_]) => _ === "new" || n.batch?.counts[_])), m = /* @__PURE__ */ I(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ I(() => n.running === "drop" ? "Cancelling the import…" : t(s) ? "Adding your photos" : "Looking for new photos");
    go(e, {
      get title() {
        return t(_);
      },
      children: (y, g) => {
        var x = Qf(), k = Je(x), A = f(k), M = p(k, 2);
        {
          var R = (L) => {
            var K = Zf(), D = Je(K);
            qs(D, () => t(i), (Ae) => {
              var se = Kf();
              let me;
              var Q = f(se);
              let ve;
              j(
                (ce) => {
                  me = je(se, 1, "track svelte-1p70u5a", null, me, { unknown: n.running && !t(d) }), ge(se, "aria-label", r[t(o)[t(i)]]), ge(se, "aria-valuenow", ce), ve = Pt(Q, "", ve, {
                    width: `${(t(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => t(d) === null ? void 0 : Math.round(t(d) * 100)
                ]
              ), w(Ae, se);
            });
            var z = p(D, 2), B = f(z), V = f(B), O = p(B, 2), U = f(O), ue = p(z, 2);
            ct(ue, 22, () => t(o), (Ae) => Ae, (Ae, se, me) => {
              var Q = Uf();
              let ve;
              var ce = f(Q), we = f(ce);
              {
                var Ce = (ye) => {
                  var oe = Yf();
                  w(ye, oe);
                };
                J(we, (ye) => {
                  t(me) < t(i) && ye(Ce);
                });
              }
              var Ne = p(ce);
              j(() => {
                ge(Q, "aria-current", t(me) === t(i) ? "step" : void 0), ve = je(Q, 1, "svelte-1p70u5a", null, ve, {
                  done: t(me) < t(i),
                  now: t(me) === t(i),
                  still: !n.running
                }), C(Ne, ` ${r[se] ?? ""}`);
              }), w(Ae, Q);
            });
            var de = p(ue, 2);
            {
              var ie = (Ae) => {
                var se = Gf(), me = f(se), Q = f(me), ve = f(Q), ce = p(Q), we = f(ce), Ce = p(me, 2);
                ct(Ce, 17, () => t(v), ([Ne, ye]) => Ne, (Ne, ye) => {
                  var oe = /* @__PURE__ */ I(() => jr(t(ye), 2));
                  let pe = () => t(oe)[0], H = () => t(oe)[1];
                  var be = Wf(), W = f(be), Pe = f(W), Ee = p(W), xe = f(Ee);
                  j(
                    (Le) => {
                      je(be, 1, co(pe()), "svelte-1p70u5a"), C(Pe, Le), C(xe, H());
                    },
                    [
                      () => n.batch?.files ? lt(n.batch.counts[pe()] ?? 0) : "–"
                    ]
                  ), w(Ne, be);
                }), j(
                  (Ne, ye) => {
                    C(ve, Ne), C(we, `found${ye ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? lt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${Cn(n.batch.bytes)}` : ""
                  ]
                ), w(Ae, se);
              };
              J(de, (Ae) => {
                t(s) || Ae(ie);
              });
            }
            var fe = p(de, 2);
            {
              var te = (Ae) => {
                var se = Xf(), me = p(f(se), 2);
                Z("click", me, function(...Q) {
                  n.onstop?.apply(this, Q);
                }), w(Ae, se);
              }, _e = (Ae) => {
                var se = Jf(), me = f(se);
                let Q;
                var ve = f(me), ce = p(me, 2);
                {
                  var we = (Ne) => {
                    var ye = Vf();
                    Z("click", ye, function(...oe) {
                      n.oncancel?.apply(this, oe);
                    }), w(Ne, ye);
                  };
                  J(ce, (Ne) => {
                    t(s) || Ne(we);
                  });
                }
                var Ce = p(ce, 2);
                j(
                  (Ne) => {
                    Q = je(me, 1, "svelte-1p70u5a", null, Q, Ne), C(ve, t(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(t(m)) })
                  ]
                ), Z("click", Ce, function(...Ne) {
                  n.oncontinue?.apply(this, Ne);
                }), w(Ae, se);
              };
              J(fe, (Ae) => {
                n.running ? Ae(te) : Ae(_e, -1);
              });
            }
            j(
              (Ae) => {
                C(V, `${Ae ?? ""} `), C(U, n.running ? t(h) : "");
              },
              [
                () => t(l)?.total ? `${u(t(l).done)} of ${u(t(l).total)}` : ""
              ]
            ), w(L, K);
          };
          J(M, (L) => {
            n.running !== "drop" && L(R);
          });
        }
        j(
          (L) => {
            ge(k, "title", n.batch?.source), C(A, `${L ?? ""} `);
          },
          [
            () => n.batch ? ls(n.batch.source, 72) : ""
          ]
        ), w(y, x);
      },
      $$slots: { default: !0 }
    });
  }
  xt();
}
Ct(["click"]);
var ev = /* @__PURE__ */ P('<p class="quiet svelte-1aecffl"> </p>'), tv = /* @__PURE__ */ P("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), nv = /* @__PURE__ */ P('<!> <main class="svelte-1aecffl"><!></main>', 1);
function rv(e, n) {
  yt(n, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(St(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => t(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !t(l) || t(l).phase === "done" && t(o) === t(l).created_at ? "start" : t(l).phase);
  async function c() {
    try {
      b(r, await Dn.status(), !0), b(a, "");
    } catch (y) {
      b(a, y.message, !0);
    }
  }
  async function u(y) {
    try {
      await y(), await c();
    } catch (g) {
      await c(), b(a, g.message, !0);
    }
  }
  Lt(() => {
    const y = { scan: "Looking for photos", add: "Adding photos" }[t(r)?.running], g = { review: "Ready to review", done: "Photos added" }[t(i)];
    document.title = y ? `${y}…` : g ?? "Add photos";
  }), Sn(() => {
    let y = 0;
    const g = async () => {
      (t(r) === null || t(r).running || !t(a)) && await c(), y = setTimeout(g, t(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(y);
  });
  function d() {
    b(o, t(l).created_at, !0), localStorage.setItem(s, t(o));
  }
  var h = Zn(), v = Je(h);
  {
    var m = (y) => {
      {
        let g = /* @__PURE__ */ I(() => t(r).error || t(a));
        jf(y, {
          get batch() {
            return t(l);
          },
          onadd: () => u(Dn.add),
          oncancel: () => u(Dn.drop),
          get error() {
            return t(g);
          }
        });
      }
    }, _ = (y) => {
      var g = nv(), x = Je(g);
      Li(x, {});
      var k = p(x, 2), A = f(k);
      {
        var M = (z) => {
          var B = ev(), V = f(B);
          j(() => C(V, t(a) || "Loading…")), w(z, B);
        }, R = (z) => {
          var B = tv();
          w(z, B);
        }, L = (z) => {
          {
            let B = /* @__PURE__ */ I(() => t(a) || t(r).error);
            Hf(z, {
              onscan: (V) => u(() => Dn.scan(V)),
              get error() {
                return t(B);
              }
            });
          }
        }, K = (z) => {
          Bd(z, {
            get batch() {
              return t(l);
            },
            onread: d
          });
        }, D = (z) => {
          {
            let B = /* @__PURE__ */ I(() => t(i) === "start" ? null : t(l)), V = /* @__PURE__ */ I(() => t(a) || t(r).error);
            $f(z, {
              get batch() {
                return t(B);
              },
              get running() {
                return t(r).running;
              },
              get error() {
                return t(V);
              },
              onstop: () => u(Dn.stop),
              oncontinue: () => u(() => t(i) === "adding" ? Dn.add() : Dn.scan()),
              oncancel: () => u(Dn.drop)
            });
          }
        };
        J(A, (z) => {
          t(r) === null ? z(M) : t(r).ready ? t(i) === "start" && t(r).running !== "scan" ? z(L, 2) : t(i) === "done" && !t(r).running ? z(K, 3) : z(D, -1) : z(R, 1);
        });
      }
      w(y, g);
    };
    J(v, (y) => {
      t(i) === "review" && !t(r).running ? y(m) : y(_, -1);
    });
  }
  w(e, h), xt();
}
const ca = "G:\\photos", nl = [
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
    toRule: (e, n) => ({
      column: "dir_under",
      op: "=",
      value: n ? `${ca}\\${n}\\${e.key}` : `${ca}\\${e.key}`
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
function Ni(e) {
  const n = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (n <= 0) return "";
  const r = e.slice(0, n), a = ca.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function mo(e, n) {
  const r = n.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function av(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const rl = { width: "wide", height: "tall", long_edge: "on the long side" };
function es(e) {
  const { column: n, op: r, value: a } = e;
  if (n in rl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${rl[n]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return n === "dir_segment" ? `Every folder named “${a}”` : n === "dir_under" ? `Everything in ${a}` : n === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function sv(e, n) {
  return typeof e == "string" && typeof n == "string" ? e.toLowerCase() === n.toLowerCase() : e === n;
}
function Oi(e, n) {
  if (!n) return null;
  const r = e.find(
    (a) => a.term && a.term.column === n.column && a.term.op === n.op && sv(a.term.value, n.value)
  );
  return r ? r.decision : null;
}
const za = (e, n = vn, r = vn, a = vn, s = vn) => {
  var o = ov(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  j(
    (m, _) => {
      je(l, 1, co(n()), "svelte-1vgp6n7"), C(i, r()), C(d, m), C(v, _);
    },
    [
      () => a() === void 0 ? "…" : lt(a()),
      () => a() === void 0 ? "" : Cn(s())
    ]
  ), w(e, o);
};
var ov = /* @__PURE__ */ P('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), lv = /* @__PURE__ */ P('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function iv(e, n) {
  yt(n, !0);
  let r = ae(n, "counts", 3, null), a = ae(n, "files", 3, null), s = ae(n, "filesAt", 3, null), o = ae(n, "stale", 3, !1), l = ae(n, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = lv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  za(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var m = p(v, 2);
  za(m, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = p(u, 2), y = p(f(_), 2), g = f(y);
  let x;
  var k = f(g);
  za(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var A = p(k, 2);
  za(A, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var M = p(g, 2), R = f(M), L = p(y, 2);
  let K;
  var D = f(L);
  {
    var z = (U) => {
      var ue = Qt("This can take half a minute.");
      w(U, ue);
    }, B = (U) => {
      var ue = Qt("Rules changed since this count. Recounting can take half a minute.");
      w(U, ue);
    }, V = (U) => {
      var ue = Qt();
      j(() => C(ue, `Saved rules only, counted at ${s() ?? ""}.`)), w(U, ue);
    }, O = (U) => {
      var ue = Qt("Not counted yet.");
      w(U, ue);
    };
    J(D, (U) => {
      t(i) ? U(z) : o() ? U(B, 1) : a() ? U(V, 2) : U(O, -1);
    });
  }
  j(() => {
    d = je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = je(g, 1, "svelte-1vgp6n7", null, x, { outdated: o() || t(i) }), M.disabled = t(i), C(R, t(i) ? "Counting…" : "Recount"), K = je(L, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), Z("click", M, function(...U) {
    n.onfiles?.apply(this, U);
  }), w(e, c), xt();
}
Ct(["click"]);
let al = "";
var cv = /* @__PURE__ */ P('<span class="badge"> </span>'), uv = /* @__PURE__ */ P('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), dv = /* @__PURE__ */ P('<button class="link">Clear</button>'), fv = /* @__PURE__ */ P('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), vv = /* @__PURE__ */ P('<span class="n"> </span>'), hv = /* @__PURE__ */ P('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), pv = /* @__PURE__ */ P('<p class="quiet svelte-19tg5h7"> </p>'), gv = /* @__PURE__ */ P('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), mv = /* @__PURE__ */ P('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function bv(e, n) {
  yt(n, !0);
  let r = ae(n, "dimensions", 19, () => []), a = ae(n, "filters", 19, () => ({})), s = ae(n, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    camera: 2,
    lens: 2,
    ext: 2,
    root: 2,
    orient: 3,
    res: 3,
    size: 3,
    grade: 3,
    gps: 4,
    pair: 4,
    dup: 4,
    dated: 4
  }, i = (R) => {
    const [L, K] = [
      l[r()[R - 1]?.name],
      l[r()[R].name]
    ];
    return L !== void 0 && K !== void 0 && L !== K;
  };
  let c = /* @__PURE__ */ X(St(al)), u = /* @__PURE__ */ X("");
  const d = (R) => a()[R] ?? [], h = /* @__PURE__ */ I(() => r().find((R) => R.name === t(c)) ?? r().find((R) => d(R.name).length > 0) ?? r().find((R) => R.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ I(() => t(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ I(() => (t(h)?.options ?? []).filter((R) => t(v).every((L) => R.label.toLowerCase().includes(L))));
  function _(R) {
    b(c, al = R, !0), b(u, "");
  }
  function y(R) {
    R.key !== "Escape" || !t(u) || (R.preventDefault(), R.stopPropagation(), b(u, ""));
  }
  function g(R) {
    const L = d(t(h).name);
    s()(t(h).name, L.includes(R) ? L.filter((K) => K !== R) : [...L, R]);
  }
  var x = mv(), k = f(x);
  ct(k, 23, r, (R) => R.name, (R, L, K, D) => {
    const z = /* @__PURE__ */ I(() => d(t(L).name).length);
    var B = uv();
    let V;
    var O = f(B), U = f(O), ue = p(O, 2);
    {
      var de = (ie) => {
        var fe = cv(), te = f(fe);
        j(() => C(te, t(z))), w(ie, fe);
      };
      J(ue, (ie) => {
        t(z) && ie(de);
      });
    }
    j(
      (ie) => {
        V = je(B, 1, "item kind svelte-19tg5h7", null, V, ie), ge(B, "aria-selected", t(L) === t(h)), ge(B, "data-current", t(L) === t(h)), C(U, t(L).title);
      },
      [
        () => ({
          here: t(L) === t(h),
          starts: i(t(K))
        })
      ]
    ), Z("click", B, () => _(t(L).name)), w(R, B);
  });
  var A = p(k, 2);
  {
    var M = (R) => {
      var L = gv(), K = f(L), D = f(K), z = f(D), B = p(D, 2);
      {
        var V = (ie) => {
          var fe = dv();
          Z("click", fe, () => s()(t(h).name, [])), w(ie, fe);
        }, O = /* @__PURE__ */ I(() => d(t(h).name).length);
        J(B, (ie) => {
          t(O) && ie(V);
        });
      }
      var U = p(K, 2);
      {
        var ue = (ie) => {
          var fe = fv();
          j(() => ge(fe, "aria-label", `Search ${t(h).title ?? ""}`)), Z("keydown", fe, y), gi(fe, () => t(u), (te) => b(u, te)), w(ie, fe);
        };
        J(U, (ie) => {
          t(h).options.length > o && ie(ue);
        });
      }
      var de = p(U, 2);
      ct(
        de,
        21,
        () => t(m),
        (ie) => ie.value,
        (ie, fe) => {
          const te = /* @__PURE__ */ I(() => d(t(h).name).includes(t(fe).value));
          var _e = hv();
          let Ae;
          var se = p(f(_e), 2), me = f(se), Q = p(se, 2);
          {
            var ve = (ce) => {
              var we = vv(), Ce = f(we);
              j((Ne) => C(Ce, Ne), [() => lt(t(fe).count)]), w(ce, we);
            };
            J(Q, (ce) => {
              t(fe).count !== null && ce(ve);
            });
          }
          j(() => {
            Ae = je(_e, 1, "item", null, Ae, { on: t(te) }), ge(_e, "aria-checked", t(te)), ge(_e, "title", t(fe).label), C(me, t(fe).label);
          }), Z("click", _e, () => g(t(fe).value)), w(ie, _e);
        },
        (ie) => {
          var fe = pv(), te = f(fe);
          j((_e) => C(te, _e), [
            () => t(u) ? `Nothing matches “${t(u).trim()}”` : "Nothing here"
          ]), w(ie, fe);
        }
      ), j(() => {
        ge(L, "aria-label", t(h).title), C(z, t(h).title);
      }), w(R, L);
    };
    J(A, (R) => {
      t(h) && R(M);
    });
  }
  w(e, x), xt();
}
Ct(["click", "keydown"]);
var _v = /* @__PURE__ */ P('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Fa(e, n) {
  yt(n, !0);
  let r = ae(n, "left", 3, 0), a = /* @__PURE__ */ X(null);
  Sn(() => {
    const i = t(a).querySelector('[data-item][data-current="true"]') ?? t(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = _v();
  let o;
  var l = f(s);
  os(l, () => n.children), pn(s, (i) => b(a, i), () => t(a)), Ht(s, (i) => Kt?.(i)), j(() => {
    ge(s, "aria-label", n.label), o = Pt(s, "", o, { left: `${r() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    yi?.apply(this, i);
  }), ir(1, s, () => ia, () => ({ duration: 180 })), ir(2, s, () => ia, () => ({ duration: 110 })), w(e, s), xt();
}
Ct(["keydown"]);
const Ii = "photos.stack", bo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], xs = { on: !0, look: bo[0].value, level: null };
function wv(e) {
  let n = null;
  try {
    n = JSON.parse(e ?? "");
  } catch {
    return { ...xs };
  }
  return n === null || typeof n != "object" ? { ...xs } : {
    on: n.on !== !1,
    look: bo.some((r) => r.value === n.look) ? n.look : xs.look,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function yv() {
  return wv(localStorage.getItem(Ii));
}
function sl({ on: e, look: n, level: r }) {
  const a = { on: e, look: n, level: r };
  return localStorage.setItem(Ii, JSON.stringify(a)), a;
}
function xv(e, n) {
  return e.level === null || n.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ol(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var kv = /* @__PURE__ */ P('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Sv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), Ev = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Tv = /* @__PURE__ */ P('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Mv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Av = /* @__PURE__ */ P('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Rv = /* @__PURE__ */ P('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Pv(e, n) {
  yt(n, !0);
  let r = ae(n, "offered", 3, null), a = ae(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(n, "none", 3, !1), o = ae(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => n.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(A) {
    const M = { ...n.stacking, ...A };
    a().photos > 0 ? b(c, M, !0) : o()(M);
  }
  function d(A) {
    A !== t(i) && u({ level: A === r().default ? null : A });
  }
  var h = Rv(), v = f(h), m = p(f(v), 2);
  let _;
  var y = p(v, 2);
  {
    var g = (A) => {
      var M = Mv(), R = Je(M), L = p(f(R), 2);
      ct(L, 21, () => bo, (V) => V.value, (V, O) => {
        var U = kv();
        let ue;
        var de = f(U), ie = p(de);
        j(() => {
          ue = je(U, 1, "look svelte-qfl0n1", null, ue, { on: n.stacking.look === t(O).value }), ge(U, "aria-checked", n.stacking.look === t(O).value), je(de, 1, `mini ${t(O).value ?? ""}`, "svelte-qfl0n1"), C(ie, ` ${t(O).label ?? ""}`);
        }), Z("click", U, () => o()({ ...n.stacking, look: t(O).value })), w(V, U);
      });
      var K = p(R, 2);
      {
        var D = (V) => {
          var O = Ev(), U = p(f(O), 2);
          ct(U, 21, () => t(l), (ue) => ue.value, (ue, de) => {
            var ie = Sv();
            let fe;
            var te = f(ie);
            j(() => {
              fe = je(ie, 1, "segment svelte-qfl0n1", null, fe, { on: t(de).value === t(i) }), ge(ie, "aria-checked", t(de).value === t(i)), C(te, t(de).label);
            }), Z("click", ie, () => d(t(de).value)), w(ue, ie);
          }), w(V, O);
        };
        J(K, (V) => {
          t(l).length && V(D);
        });
      }
      var z = p(K, 2);
      {
        var B = (V) => {
          var O = Tv();
          w(V, O);
        };
        J(z, (V) => {
          s() && V(B);
        });
      }
      w(A, M);
    };
    J(y, (A) => {
      n.stacking.on && A(g);
    });
  }
  var x = p(y, 2);
  {
    var k = (A) => {
      var M = Av(), R = f(M), L = f(R), K = p(R, 2), D = f(K), z = p(D, 2);
      j(
        (B) => C(L, `This clears your selection of ${B ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => lt(a().photos)]
      ), Z("click", D, () => b(c, null)), Z("click", z, () => {
        const B = t(c);
        b(c, null), o()(B);
      }), w(A, M);
    };
    J(x, (A) => {
      t(c) && A(k);
    });
  }
  j(() => {
    ge(v, "aria-checked", n.stacking.on), _ = je(m, 1, "switch", null, _, { on: n.stacking.on });
  }), Z("click", v, () => u({ on: !n.stacking.on })), w(e, h), xt();
}
Ct(["click"]);
var Cv = /* @__PURE__ */ P('<span class="badge"> </span>'), Lv = /* @__PURE__ */ P("Filters<!>", 1), Nv = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ P('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Iv = /* @__PURE__ */ P('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Dv = /* @__PURE__ */ P('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), jv = /* @__PURE__ */ P('<button class="link svelte-zne36e">Clear all</button>'), zv = /* @__PURE__ */ P("<div><!> <!></div>"), Fv = /* @__PURE__ */ P('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), qv = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Bv = /* @__PURE__ */ P('<div class="under svelte-zne36e" data-col=""><button class="item" role="switch" data-item=""><span class="name">Day headings</span> <span aria-hidden="true"></span></button></div>'), Hv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Kv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Yv = /* @__PURE__ */ P('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Uv = /* @__PURE__ */ P('<button class="menu go">Stack these</button>'), Wv = /* @__PURE__ */ P('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Gv = /* @__PURE__ */ P('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Xv = /* @__PURE__ */ P('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Vv = /* @__PURE__ */ P('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Jv(e, n) {
  yt(n, !0);
  const r = (ee, Me = vn, Qe) => {
    let qe = /* @__PURE__ */ to(() => vc(Qe?.(), !1));
    var Re = Nv();
    let Ie;
    var We = f(Re);
    {
      var $e = (Be) => {
        var Ye = Qt();
        j(() => C(Ye, t(se))), w(Be, Ye);
      }, et = (Be) => {
        var Ye = Lv(), bt = p(Je(Ye));
        {
          var Mt = (Et) => {
            var Ft = Cv(), Vt = f(Ft);
            j(() => C(Vt, t(me))), w(Et, Ft);
          };
          J(bt, (Et) => {
            t(me) && Et(Mt);
          });
        }
        w(Be, Ye);
      }, ze = (Be) => {
        var Ye = Qt();
        j(() => C(Ye, i().on ? "Stacks" : "Stacks off")), w(Be, Ye);
      };
      J(We, (Be) => {
        Me() === "sort" ? Be($e) : Me() === "filters" ? Be(et, 1) : Be(ze, -1);
      });
    }
    j(() => {
      Ie = je(Re, 1, "menu svelte-zne36e", null, Ie, { open: t(O) === Me(), on: t(qe) }), ge(Re, "aria-expanded", t(O) === Me());
    }), Z("click", Re, (Be) => oe(Me(), Be)), w(ee, Re);
  };
  let a = ae(n, "facets", 3, null), s = ae(n, "filters", 19, () => ({})), o = ae(n, "sort", 3, "newest"), l = ae(n, "byDay", 3, null), i = ae(n, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ae(n, "total", 3, null), u = ae(n, "tiles", 3, null), d = ae(n, "stacked", 3, null), h = ae(n, "loading", 3, !1), v = ae(n, "day", 3, null), m = ae(n, "selecting", 3, !1), _ = ae(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), y = ae(n, "onfilter", 3, () => {
  }), g = ae(n, "onsort", 3, () => {
  }), x = ae(n, "onbyday", 3, () => {
  }), k = ae(n, "onstack", 3, () => {
  }), A = ae(n, "onclear", 3, () => {
  }), M = ae(n, "onday", 3, () => {
  }), R = ae(n, "onleaveday", 3, () => {
  }), L = ae(n, "onselecting", 3, () => {
  }), K = ae(n, "oncopy", 3, () => {
  }), D = ae(n, "ondeselect", 3, () => {
  }), z = ae(n, "onstackthese", 3, null), B = ae(n, "fixing", 3, !1), V = ae(n, "ontriage", 3, () => {
  }), O = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ X(null), ue = /* @__PURE__ */ X(0), de = /* @__PURE__ */ X(null);
  const ie = /* @__PURE__ */ I(() => u() ?? c()), fe = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), te = ({ options: ee }) => ee.length > 1 || ee.length === 1 && ee[0].count < a().total, _e = /* @__PURE__ */ I(() => (a()?.dimensions ?? []).filter((ee) => te(ee) || s()[ee.name]?.length)), Ae = /* @__PURE__ */ I(() => a()?.sorts ?? []), se = /* @__PURE__ */ I(() => t(Ae).find((ee) => ee.value === o())?.label ?? o()), me = /* @__PURE__ */ I(() => Object.values(s()).reduce((ee, Me) => ee + Me.length, 0)), Q = /* @__PURE__ */ I(() => t(_e).flatMap((ee) => (s()[ee.name] ?? []).map((Me) => ({
    dimension: ee.name,
    value: Me,
    title: ee.title,
    label: ee.options.find((Qe) => Qe.value === Me)?.label ?? String(Me)
  }))));
  function ve(ee) {
    y()(ee.dimension, s()[ee.dimension].filter((Me) => Me !== ee.value));
  }
  let ce = /* @__PURE__ */ X(!1);
  const we = /* @__PURE__ */ I(() => t(O) === "filters" ? t(ce) : t(Q).length > 0), Ce = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ne = /* @__PURE__ */ I(() => Math.min(Ce[t(O)] ?? 0, t(ue))), ye = /* @__PURE__ */ I(() => Math.max(0, Math.min((t(de)?.offsetLeft ?? 0) - 13, t(ue) - t(Ne))));
  function oe(ee, Me) {
    b(de, Me.currentTarget, !0), b(ce, t(Q).length > 0), b(O, t(O) === ee ? "" : ee, !0);
  }
  function pe() {
    b(O, ""), t(de)?.focus({ preventScroll: !0 });
  }
  function H(ee) {
    ee.key === "Escape" && t(O) && pe();
  }
  function be(ee) {
    t(O) && !ee.target.closest(".popover, [aria-haspopup]") && b(O, "");
  }
  function W(ee) {
    t(O) && !ee.target.closest(".popover, [aria-haspopup]") && b(O, "");
  }
  Lt(() => {
    v()?.day, b(O, "");
  }), Sn(() => {
    const ee = new ResizeObserver(([Me]) => {
      const Qe = Math.round(Me.borderBoxSize?.[0]?.blockSize ?? Me.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Qe + "px");
    });
    return ee.observe(t(U)), () => {
      ee.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Pe = Vv();
  _t("keydown", an, H), _t("pointerdown", an, be), _t("focusin", an, W);
  var Ee = Je(Pe), xe = f(Ee), Le = f(xe);
  let Ue;
  var Xe = f(Le), Ve = f(Xe), Ge = f(Ve), dt = p(Ve, 2), wt = f(dt), pt = p(dt, 2);
  {
    var rt = (ee) => {
      var Me = Ov(), Qe = p(Je(Me), 2), qe = f(Qe), Re = p(Qe, 2), Ie = f(Re);
      j(
        (We) => {
          C(qe, We), C(Ie, t(fe) === 1 ? "stack" : "stacks");
        },
        [() => lt(t(fe))]
      ), w(ee, Me);
    };
    J(pt, (ee) => {
      t(fe) && ee(rt);
    });
  }
  Ht(Le, (ee) => Kt?.(ee));
  var at = p(xe, 2), ut = f(at);
  let st;
  var tt = f(ut);
  {
    var nt = (ee) => {
      var Me = Iv(), Qe = Je(Me), qe = f(Qe), Re = p(Qe, 2), Ie = f(Re), We = p(Ie, 2), $e = f(We), et = p(We, 2), ze = p(Re, 2), Be = f(ze);
      r(Be, () => "stacks", () => !i().on);
      var Ye = p(Be, 2);
      Vs(Ye, {}), j(
        (bt, Mt, Et) => {
          ge(Ie, "title", bt), Ie.disabled = !v().previous, C($e, Mt), ge(et, "title", Et), et.disabled = !v().next;
        },
        [
          () => v().previous ? Tr(v().previous) : "No earlier photos",
          () => Tr(v().day),
          () => v().next ? Tr(v().next) : "No later photos"
        ]
      ), Z("click", qe, () => R()()), Z("click", Ie, () => M()(v().previous)), Z("click", et, () => M()(v().next)), w(ee, Me);
    }, N = (ee) => {
      var Me = Fv(), Qe = Je(Me), qe = f(Qe);
      r(qe, () => "sort");
      var Re = p(qe, 2);
      r(Re, () => "filters", () => t(me) > 0);
      var Ie = p(Re, 2);
      r(Ie, () => "stacks", () => !i().on);
      var We = p(Ie, 2);
      let $e;
      var et = p(We, 2);
      {
        var ze = (Et) => {
          var Ft = zv();
          let Vt;
          var tn = f(Ft);
          ct(tn, 17, () => t(Q), (Tt) => Tt.dimension + " " + Tt.value, (Tt, At) => {
            var ne = Dv(), De = f(ne), Ke = f(De);
            j(() => {
              ge(ne, "title", `${t(At).title ?? ""}: ${t(At).label ?? ""}`), ge(ne, "aria-label", `Remove ${t(At).title ?? ""}: ${t(At).label ?? ""}`), C(Ke, t(At).label);
            }), Z("click", ne, () => ve(t(At))), w(Tt, ne);
          });
          var kt = p(tn, 2);
          {
            var Yt = (Tt) => {
              var At = jv();
              Z("click", At, () => A()()), w(Tt, At);
            };
            J(kt, (Tt) => {
              t(Q).length > 1 && Tt(Yt);
            });
          }
          j(() => Vt = je(Ft, 1, "chips svelte-zne36e", null, Vt, { waiting: !t(we) })), w(Et, Ft);
        };
        J(et, (Et) => {
          (t(Q).length || t(we)) && Et(ze);
        });
      }
      var Be = p(Qe, 2), Ye = f(Be);
      Vs(Ye, {});
      var bt = p(Ye, 2);
      let Mt;
      j(() => {
        $e = je(We, 1, "menu svelte-zne36e", null, $e, { on: m() }), ge(We, "aria-checked", m()), Mt = je(bt, 1, "menu round svelte-zne36e", null, Mt, { open: t(O) === "more" }), ge(bt, "aria-expanded", t(O) === "more");
      }), Z("click", We, () => L()(!m())), Z("click", bt, (Et) => oe("more", Et)), w(ee, Me);
    };
    J(tt, (ee) => {
      v() ? ee(nt) : ee(N, -1);
    });
  }
  Ht(ut, (ee) => Kt?.(ee));
  var F = p(ut, 2);
  {
    var T = (ee) => {
      Fa(ee, {
        label: "Sort",
        get left() {
          return t(ye);
        },
        get width() {
          return t(Ne);
        },
        children: (Me, Qe) => {
          var qe = Hv(), Re = Je(qe);
          ct(Re, 23, () => t(Ae), ($e) => $e.value, ($e, et, ze) => {
            var Be = qv();
            let Ye;
            var bt = f(Be), Mt = f(bt);
            j(() => {
              Ye = je(Be, 1, "item svelte-zne36e", null, Ye, {
                pair: t(ze) > 0 && t(ze) % 2 === 0,
                on: t(et).value === o()
              }), ge(Be, "aria-checked", t(et).value === o()), ge(Be, "data-current", t(et).value === o()), C(Mt, t(et).label);
            }), Z("click", Be, () => {
              g()(t(et).value), pe();
            }), w($e, Be);
          });
          var Ie = p(Re, 2);
          {
            var We = ($e) => {
              var et = Bv(), ze = f(et), Be = p(f(ze), 2);
              let Ye;
              j(() => {
                ge(ze, "aria-checked", l()), Ye = je(Be, 1, "switch", null, Ye, { on: l() });
              }), Z("click", ze, () => x()(!l())), w($e, et);
            };
            J(Ie, ($e) => {
              l() !== null && $e(We);
            });
          }
          w(Me, qe);
        },
        $$slots: { default: !0 }
      });
    }, G = (ee) => {
      Fa(ee, {
        label: "Filters",
        get left() {
          return t(ye);
        },
        get width() {
          return t(Ne);
        },
        children: (Me, Qe) => {
          bv(Me, {
            get dimensions() {
              return t(_e);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return y();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, ke = (ee) => {
      Fa(ee, {
        label: "Stacks",
        get left() {
          return t(ye);
        },
        get width() {
          return t(Ne);
        },
        children: (Me, Qe) => {
          {
            let qe = /* @__PURE__ */ I(() => a()?.stacking), Re = /* @__PURE__ */ I(() => !h() && c() !== null && c() === u());
            Pv(Me, {
              get stacking() {
                return i();
              },
              get offered() {
                return t(qe);
              },
              get selected() {
                return _();
              },
              get none() {
                return t(Re);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Te = (ee) => {
      Fa(ee, {
        label: "More",
        get left() {
          return t(ye);
        },
        get width() {
          return t(Ne);
        },
        children: (Me, Qe) => {
          var qe = Kv(), Re = f(qe), Ie = p(Re, 2);
          Z("click", Re, () => location.assign("/add")), Z("click", Ie, () => V()()), w(Me, qe);
        },
        $$slots: { default: !0 }
      });
    };
    J(F, (ee) => {
      t(O) === "sort" ? ee(T) : t(O) === "filters" ? ee(G, 1) : t(O) === "stacks" ? ee(ke, 2) : t(O) === "more" && ee(Te, 3);
    });
  }
  pn(Ee, (ee) => b(U, ee), () => t(U));
  var Oe = p(Ee, 2);
  {
    var Fe = (ee) => {
      var Me = Xv(), Qe = f(Me);
      {
        var qe = (Ie) => {
          var We = Wv(), $e = Je(We), et = f($e), ze = f(et), Be = p(et, 2), Ye = f(Be), bt = p(Be, 2);
          {
            var Mt = (kt) => {
              var Yt = Yv(), Tt = p(Je(Yt), 2), At = f(Tt), ne = p(Tt, 2), De = f(ne);
              j(
                (Ke) => {
                  C(At, Ke), C(De, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => lt(_().stacks)]
              ), w(kt, Yt);
            };
            J(bt, (kt) => {
              _().stacks && kt(Mt);
            });
          }
          var Et = p($e, 2);
          {
            var Ft = (kt) => {
              var Yt = Uv();
              j(() => Yt.disabled = B()), Z("click", Yt, () => z()()), w(kt, Yt);
            };
            J(Et, (kt) => {
              z() && kt(Ft);
            });
          }
          var Vt = p(Et, 2), tn = p(Vt, 2);
          j(
            (kt) => {
              C(ze, kt), C(Ye, _().photos === 1 ? "photo" : "photos");
            },
            [() => lt(_().photos)]
          ), Z("click", Vt, () => K()()), Z("click", tn, () => D()()), w(Ie, We);
        }, Re = (Ie) => {
          var We = Gv(), $e = p(Je(We), 2);
          Z("click", $e, () => L()(!1)), w(Ie, We);
        };
        J(Qe, (Ie) => {
          _().photos ? Ie(qe) : Ie(Re, -1);
        });
      }
      Ht(Me, (Ie) => Kt?.(Ie)), ir(1, Me, () => $a, () => ({ duration: 180 })), ir(2, Me, () => $a, () => ({ duration: 120 })), w(ee, Me);
    };
    J(Oe, (ee) => {
      m() && !v() && ee(Fe);
    });
  }
  j(
    (ee) => {
      Ue = je(Le, 1, "glass lifts tally svelte-zne36e", null, Ue, { paired: i().on, loading: h() }), ge(Le, "aria-busy", h()), C(Ge, ee), C(wt, t(ie) === 1 ? "photo" : "photos"), st = je(ut, 1, "glass lifts bar svelte-zne36e", null, st, { chipped: t(we) });
    },
    [() => t(ie) === null ? "…" : lt(t(ie))]
  ), Pr(at, "clientWidth", (ee) => b(ue, ee)), w(e, Pe), xt();
}
Ct(["click"]);
const Zv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], ll = "That photo is no longer in the library.", il = "The file for that photo is not where it should be.", Qv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ll,
  "/api/reveal 404": ll,
  "/api/reveal 403": il,
  "/api/reveal 409": il
};
function $v(e) {
  const n = String(e), [, r, a] = n.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Zv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Qv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(n) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function eh(e) {
  const n = e - 1;
  return n * n * n + 1;
}
function th(e, { from: n, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = eh } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = nh(e), v = e.clientWidth / r.width / h, m = e.clientHeight / r.height / h, _ = n.left + n.width * u, y = n.top + n.height * d, g = r.left + r.width * u, x = r.top + r.height * d, k = (_ - g) * v, A = (y - x) * m, M = n.width / r.width, R = n.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + A * A)) : o,
    easing: l,
    css: (L, K) => {
      var D = K * k, z = K * A, B = L + K * M, V = L + K * R;
      return `transform: ${c} translate(${D}px, ${z}px) scale(${B}, ${V});`;
    }
  };
}
function nh(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var n = e, r = 1; n !== null; )
    r *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return r;
}
function rh(e) {
  const n = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: n.key };
}
function ah(e, n) {
  const r = e.filter((a) => a.id !== n.id).map((a) => a.s);
  return { action: "cover", photos: [n.s], over: r };
}
function sh(e) {
  return { action: "remove", photos: [e.s] };
}
function oh(e, n = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...n] };
}
function lh(e) {
  return e?.endsWith("-alone") ?? !1;
}
const zt = 4, xn = 220, Js = 340, ts = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, ih = 3;
function is(e, n) {
  const r = (n.m?.length ?? 1) - 1;
  return (ts[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function cr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function ch(e, n, r, a, s, o) {
  let l = n;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += cr(e[i]), u += cr(e[i]) * is(o, e[i]), i++, d = (r - zt * (i - l - 1) + u) / c, !(d <= xn)); )
      ;
    if (d > xn && !a) break;
    s(l, i, Math.round(d > Js ? xn : d)), l = i;
  }
  return l;
}
const _o = 28, uh = {
  diary: { by: 0, plus: 38, before: 14 },
  note: { by: 0, plus: 28, before: 14 },
  spine: { by: 0, plus: 19, before: 14 }
}, Pn = { tiles: null }, Di = (e) => Math.round(Pn.tiles.by * e) + Pn.tiles.plus;
function dh(e, n, r, a, s, o, l) {
  const i = a ? e.length : e.length - cs;
  let c = n;
  for (; c < i; ) {
    let u = c, d = 0, h = r + zt, v = 1 / 0;
    for (; u < i; ) {
      const m = cr(e[u]);
      if (d += m, h += m * is(o, e[u]) - zt, (u === 0 || yn(e, u, l) !== yn(e, u - 1, l)) && (d += Pn.tiles.by, h -= zt + Pn.tiles.plus + (u > c ? Pn.tiles.before : 0)), u++, v = h / d, v <= xn) break;
    }
    if (v > xn && !a) break;
    s(c, u, Math.round(v > Js ? xn : v), v > Js), c = u;
  }
  return c;
}
const Zs = 34, fh = 24, vh = 160, ji = 300, hh = (e) => Math.min(vh, e * 0.3), ph = 4, cl = 64, cs = 8;
function yn(e, n, r) {
  let a = e[n].d ?? "";
  for (let s = n + 1; r && s <= n + cs && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ba(e, n, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = n; u < r; u++)
    l += cr(e[u]), i += cr(e[u]) * is(o, e[u]);
  const c = zt * (r - n - 1) + (_o - zt) * (a - 1);
  return (s - c + i) / l;
}
function gh(e) {
  return e > ji ? 2 + 2 * (1 - xn / e) : 0.1 + 3 * (e / xn - 1) ** 2;
}
function ul(e, n, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < n && l < o - 1) break;
      const c = a[l].cost + gh(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function mh(e, n, r, a, s, o, l) {
  const i = a ? e.length : e.length - cs, c = (h, v, m) => {
    const _ = m > ji;
    s(h, v, Math.round(_ ? xn : m), _);
  }, u = hh(r);
  let d = n;
  for (; d < i; ) {
    const h = [];
    let v = d, m = !0;
    for (; v < i && v - d < cl; ) {
      const k = yn(e, v, l), A = v > 0 && yn(e, v - 1, l) === k;
      let M = v + 1;
      for (; M < i && yn(e, M, l) === k; ) M++;
      if (A || ba(e, v, M, 1, r, o) < u) break;
      if (M === i && !a) {
        m = !1;
        break;
      }
      h.push({ from: v, to: M }), v = M;
    }
    if (h.length) {
      if (!m || v === i && !a) return d;
      const k = ul(h.length, u, (A, M) => ba(e, h[A].from, h[M - 1].to, M - A, r, o));
      v - d >= cl && v < i && k.length > 2 && (k.length -= 2);
      for (const A of k) c(h[A.from].from, h[A.to - 1].to, A.height);
      d = h[k[k.length - 1].to - 1].to;
      continue;
    }
    if (!m) return d;
    const _ = yn(e, d, l);
    let y = d + 1;
    for (; y < i && yn(e, y, l) === _; ) y++;
    let g = 0;
    for (let k = d; k < y; k++) g += cr(e[k]) * xn;
    for (; g > r * ph; ) {
      let k = d + 1;
      for (; k < y && ba(e, d, k, 1, r, o) > xn; ) k++;
      for (c(d, k, ba(e, d, k, 1, r, o)); d < k; d++) g -= cr(e[d]) * xn;
    }
    if (y === i && !a) return d;
    const x = d;
    for (const k of ul(y - x, u, (A, M) => ba(e, x + A, x + M, 1, r, o)))
      c(x + k.from, x + k.to, k.height);
    d = y;
  }
  return d;
}
function zi(e, n, r, a, s, o, l = null) {
  const i = e[e.length - 1];
  let c = i ? i.top + i.height + zt : 0;
  const u = (d, h, v, m = !1) => {
    const _ = [];
    for (let g = d; l && g < h; g++) {
      const x = yn(n, g, l), k = g > 0 ? yn(n, g - 1, l) : void 0;
      x !== k && _.push({ at: g, day: x, month: k === void 0 || x?.slice(0, 7) !== k?.slice(0, 7) });
    }
    const y = _.length && !Pn.tiles ? Zs + (d > 0 ? fh : 0) : 0;
    e.push({ top: c + y, height: v, from: d, to: h, lead: y, loose: m, days: _ }), c += y + v + zt;
  };
  return (l ? Pn.tiles ? dh : mh : ch)(n, r, a, s, u, o, l);
}
function ua(e, n, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    Pn.tiles ? e.days?.some((d) => d.at === l) && (o += Di(e.height) + zt + (l > e.from ? Pn.tiles.before : 0)) : l > e.from && e.days?.some((d) => d.at === l) && (o += _o - zt);
    const i = is(a, n[l]), c = Math.round(cr(n[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + zt;
  }
  return s;
}
function bh(e, n, r, a) {
  if (!e.days.length) return [];
  const s = ua(e, n, r, a);
  if (Pn.tiles) {
    const o = Di(e.height);
    return e.days.map((l, i) => ({
      ...l,
      leads: i === 0,
      x: s[l.at - e.from].x - o - zt,
      w: o,
      top: e.top,
      height: e.height
    }));
  }
  return e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - _o / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - Zs, height: Zs };
  });
}
function _h(e, n) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= n ? r : Array.from({ length: n }, (a, s) => r[Math.floor((s + 0.5) * r.length / n)]);
}
function Qs(e, n) {
  return ts[e] ? _h(n, ts[e].steps.length) : [];
}
function Fi(e, n, r, a) {
  const { steps: s, lean: o } = ts[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + ih * (u + 1) / n) };
  });
}
function ks(e, n, r, a, s) {
  const o = Un(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ua(c, n, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Un(e, n, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < n ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const wh = 25;
function dl(e, n, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = cr(o) * r;
    s + zt + l > n && (a.push([]), s = -zt), a.at(-1).push(l), s += zt + l;
  }
  return a;
}
function fl(e, n, r) {
  if (!e.length || n <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, n / Math.max(...e.map(cr)));
  const o = (d) => {
    const h = dl(e, n, d).length;
    return h * d + zt * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < wh && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = dl(e, n, a), i = (d) => d.reduce((h, v) => h + v, 0) + zt * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (r - l.length * a - zt * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((m) => {
      const _ = {
        x: Math.round(v),
        y: Math.round(u + h * (a + zt)),
        w: Math.round(m),
        h: Math.round(a)
      };
      return v += m + zt, _;
    });
  });
}
function vl(e, n) {
  if (!e || !n.w || !n.h) return null;
  const r = e.x + e.w / 2 - (n.x + n.w / 2), a = e.y + e.h / 2 - (n.y + n.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / n.w}, ${e.h / n.h})`;
}
function yh(e, n) {
  if (!n || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === n.id);
  return r >= 0 ? r : Math.min(n.at, e.length - 1);
}
const Ss = (e) => {
  var n = xh();
  w(e, n);
};
var xh = /* @__PURE__ */ Ln('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), kh = /* @__PURE__ */ P('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Sh = /* @__PURE__ */ P('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Eh = /* @__PURE__ */ P('<div class="picture svelte-5g1i2z"><!></div>'), Th = /* @__PURE__ */ P('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Mh = /* @__PURE__ */ P('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Ah = /* @__PURE__ */ P('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Rh = /* @__PURE__ */ P("<div><!> <!></div>"), Ph = /* @__PURE__ */ P('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ch = /* @__PURE__ */ P('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Lh = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nh = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Oh = /* @__PURE__ */ P('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ih = /* @__PURE__ */ P('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Dh(e, n) {
  yt(n, !0);
  const r = (ne, De = vn) => {
    var Ke = kh(), vt = Je(Ke), qt = p(vt, 2);
    let nn;
    j(
      (En) => {
        ge(vt, "src", `/t/${De().s ?? ""}.webp`), ge(qt, "src", `/d/${De().s ?? ""}.webp`), ge(qt, "decoding", t(te) >= 0 ? "sync" : "async"), nn = je(qt, 1, "svelte-5g1i2z", null, nn, En);
      },
      [() => ({ loaded: t(U).has(De().id) })]
    ), _t("load", qt, () => b(U, new Set(t(U)).add(De().id), !0)), w(ne, Ke);
  };
  let a = ae(n, "frames", 19, () => []), s = ae(n, "cover", 3, null), o = ae(n, "origin", 3, null), l = ae(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(n, "caption", 3, async () => null), c = ae(n, "onsameday", 3, null), u = ae(n, "name", 3, null), d = ae(n, "onfix", 3, () => {
  }), h = ae(n, "fixing", 3, !1), v = ae(n, "still", 3, !1), m = ae(n, "back", 3, !1), _ = ae(n, "forward", 3, !1), y = ae(n, "onstep", 3, () => {
  }), g = ae(n, "onreveal", 3, () => {
  }), x = ae(n, "onclose", 3, () => {
  }), k = /* @__PURE__ */ X(St(document.documentElement.clientWidth)), A = /* @__PURE__ */ X(St(document.documentElement.clientHeight));
  const M = 84, R = 44, L = /* @__PURE__ */ I(() => t(k) < 640), K = /* @__PURE__ */ I(() => t(L) ? 64 : 28), D = /* @__PURE__ */ I(() => t(L) ? 12 : 72), z = /* @__PURE__ */ I(() => a().length > 1), B = /* @__PURE__ */ I(() => t(z) ? `${a().length} photos in this stack` : "One photo"), V = /* @__PURE__ */ I(() => a().findIndex((ne) => ne.id === s()));
  let O = /* @__PURE__ */ X(null), U = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set()));
  const ue = /* @__PURE__ */ I(() => Math.max(0, t(k) - t(D) * 2)), de = /* @__PURE__ */ I(() => Math.max(0, t(A) - t(K) - M)), ie = /* @__PURE__ */ I(() => fl(a(), t(ue), t(de)));
  let fe = /* @__PURE__ */ X(null);
  const te = /* @__PURE__ */ I(() => yh(a(), t(fe))), _e = /* @__PURE__ */ I(() => t(ie).map((ne, De) => De === t(te) ? fl([a()[De]], t(ue), t(de))[0] : ne)), Ae = /* @__PURE__ */ I(() => t(te) >= 0 ? `${t(te) + 1} of ${a().length}` : `${a().length} photos`), se = /* @__PURE__ */ I(() => a()[t(te) >= 0 ? t(te) : Math.max(0, t(V))]);
  function me(ne, De, Ke) {
    const vt = ne.id === s() || Ke === t(te) ? o() : l().get(ne.id);
    return vt ? vl(
      {
        x: vt.left - t(D),
        y: vt.top - t(ve) - t(K),
        w: vt.width,
        h: vt.height
      },
      De
    ) : null;
  }
  let Q = window.scrollY, ve = /* @__PURE__ */ X(0);
  Lt(() => {
    o(), Q = window.scrollY;
  });
  let ce = /* @__PURE__ */ X(null);
  const we = /* @__PURE__ */ I(() => t(se)?.id);
  Lt(() => {
    const ne = t(we);
    let De = !0;
    const Ke = setTimeout(
      async () => {
        const vt = await i()(ne);
        De && b(ce, vt, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(Ke);
    };
  });
  const Ce = 220, Ne = 110, ye = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let oe = /* @__PURE__ */ X(null), pe = null, H = 0;
  const be = (ne) => t(O)?.querySelectorAll(".frame")[ne];
  function W() {
    pe?.cancel(), pe = null, b(oe, null);
  }
  async function Pe(ne, De) {
    const Ke = t(O).querySelector(".frames").getBoundingClientRect(), vt = be(ne).getBoundingClientRect();
    if (W(), b(fe, De, !0), ye() || (b(oe, a()[ne].id, !0), await Rr(), !t(
      O
      // closed meanwhile
    ))) return;
    const qt = {
      x: vt.left - Ke.left,
      y: vt.top - Ke.top,
      w: vt.width,
      h: vt.height
    }, nn = be(ne)?.animate({ transform: [vl(qt, t(_e)[ne]) ?? "none", "none"] }, {
      duration: Ce,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!nn) return W();
    pe = nn, nn.onfinish = () => pe === nn && W();
  }
  let Ee = !1;
  function xe(ne, De) {
    t(pt) || (Ee = De, Pe(ne, { id: a()[ne].id, at: ne }), t(O).focus({ preventScroll: !0 }));
  }
  async function Le() {
    const ne = t(te);
    await Pe(ne, null), Ee && t(O) && be(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ue(ne) {
    const De = t(te) + ne;
    De < 0 || De >= a().length || (W(), b(fe, { id: a()[De].id, at: De }, !0));
  }
  Lt(() => {
    t(te), a().length < 2 && b(fe, null), Rr().then(() => {
      document.activeElement === document.body && t(O)?.focus({ preventScroll: !0 });
    });
  });
  const Xe = 1600;
  let Ve = /* @__PURE__ */ X(!1), Ge = 0;
  function dt() {
    b(Ve, !1), clearTimeout(Ge), Ge = setTimeout(() => b(Ve, !0), Xe);
  }
  const wt = 220;
  let pt = /* @__PURE__ */ X(!1), rt = 0;
  function at() {
    t(pt) || (W(), b(ve, window.scrollY - Q), b(pt, !0), rt = setTimeout(x(), wt));
  }
  function ut(ne, De = !1) {
    if (t(pt)) return;
    if (t(te) < 0) {
      y()(ne, De);
      return;
    }
    const Ke = performance.now();
    De && Ke - H < Ne || (H = Ke, Ue(ne));
  }
  function st(ne) {
    const De = [...t(O).querySelectorAll("button:not(:disabled)")].filter((qt) => qt.checkVisibility({ visibilityProperty: !0 })), Ke = De.indexOf(document.activeElement), vt = Ke >= 0 || document.activeElement === t(O);
    (ne.shiftKey ? Ke > 0 : vt && Ke < De.length - 1) || (ne.preventDefault(), De.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function tt(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        st(ne);
        return;
      }
      if (ne.key === "Escape") {
        t(te) >= 0 && !t(pt) ? Le() : at();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === t(O)) {
        if (ne.preventDefault(), ne.repeat || !t(z)) return;
        t(te) >= 0 ? Le() : xe(Math.max(0, t(V)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), ut(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function nt(ne) {
    ne.button !== 0 || !t(O).contains(ne.target) || ne.target.closest(".frame, .lane, .actions") || at();
  }
  Sn(() => (t(O)?.focus(), dt(), () => {
    pe?.cancel(), clearTimeout(Ge), clearTimeout(rt);
  }));
  var N = Ih();
  _t("keydown", an, tt), _t("pointerdown", an, nt), _t("pointermove", an, dt);
  let F;
  Pt(N, "", {}, { "--leave": "220ms" });
  var T = f(N);
  let G, ke;
  ct(T, 31, a, (ne) => ne.id, (ne, De, Ke) => {
    var vt = Rh();
    let qt, nn;
    var En = f(vt);
    {
      var E = (he) => {
        var le = Sh(), He = f(le);
        r(He, () => t(De)), j(() => ge(le, "aria-label", t(Ke) === t(te) ? "Back to the whole stack" : `Enlarge photo ${t(Ke) + 1} of ${a().length}${t(Ke) === t(V) ? ", the cover" : ""}`)), Z("click", le, (gt) => t(Ke) === t(te) ? Le() : xe(t(Ke), gt.detail === 0)), w(he, le);
      }, q = (he) => {
        var le = Eh(), He = f(le);
        r(He, () => t(De)), w(he, le);
      };
      J(En, (he) => {
        t(z) ? he(E) : he(q, -1);
      });
    }
    var Y = p(En, 2);
    {
      var re = (he) => {
        var le = Ah();
        let He;
        var gt = f(le);
        {
          var Ut = (cn) => {
            var Mn = Th(), yr = f(Mn);
            Ss(yr), w(cn, Mn);
          }, Bt = (cn) => {
            var Mn = Mh(), yr = f(Mn);
            Ss(yr), Z("click", Mn, () => d()("cover", t(De))), w(cn, Mn);
          };
          J(gt, (cn) => {
            t(Ke) === t(V) ? cn(Ut) : cn(Bt, -1);
          });
        }
        var Tn = p(gt, 2);
        j(() => He = je(le, 1, "tools svelte-5g1i2z", null, He, {
          small: t(_e)[t(Ke)].w < 264,
          tiny: t(_e)[t(Ke)].w < 130
        })), Z("click", Tn, () => d()("remove", t(De))), w(he, le);
      };
      J(Y, (he) => {
        t(z) && u() && he(re);
      });
    }
    j(
      (he, le) => {
        qt = je(vt, 1, "frame svelte-5g1i2z", null, qt, he), nn = Pt(vt, "", nn, le);
      },
      [
        () => ({
          cover: t(Ke) === t(V),
          large: t(Ke) === t(te),
          top: t(De).id === t(oe),
          flies: t(Ke) === t(V) || l().has(t(De).id) || t(pt) && t(Ke) === t(te)
        }),
        () => ({
          left: `${t(_e)[t(Ke)].x ?? ""}px`,
          top: `${t(_e)[t(Ke)].y ?? ""}px`,
          width: `${t(_e)[t(Ke)].w ?? ""}px`,
          height: `${t(_e)[t(Ke)].h ?? ""}px`,
          "--flight": me(t(De), t(_e)[t(Ke)], t(Ke))
        })
      ]
    ), Yu(vt, () => th, () => ({ duration: t(te) >= 0 || ye() ? 0 : 220 })), w(ne, vt);
  });
  var Te = p(T, 2);
  let Oe;
  var Fe = f(Te);
  {
    var ee = (ne) => {
      var De = Ph(), Ke = f(De);
      j(() => C(Ke, t(Ae))), w(ne, De);
    };
    J(Fe, (ne) => {
      t(z) && ne(ee);
    });
  }
  var Me = p(Fe, 2), Qe = f(Me), qe = p(Me, 2);
  {
    var Re = (ne) => {
      var De = Ch(), Ke = Je(De);
      let vt;
      var qt = f(Ke);
      Ss(qt);
      var nn = p(qt, 1, !0), En = p(Ke, 2), E = f(En);
      j(() => {
        vt = je(Ke, 1, "crown svelte-5g1i2z", null, vt, { on: t(te) === t(V) }), ge(Ke, "aria-disabled", t(te) === t(V)), C(nn, t(te) === t(V) ? "Cover" : "Make cover"), C(E, t(L) ? "Take out" : "Take out of stack");
      }), Z("click", Ke, () => t(te) !== t(V) && d()("cover", t(se))), Z("click", En, () => d()("remove", t(se))), w(ne, De);
    }, Ie = (ne) => {
      var De = Lh(), Ke = p(f(De)), vt = f(Ke);
      j(
        (qt) => {
          De.disabled = !t(ce)?.day, C(vt, qt);
        },
        [() => t(ce)?.day ? lt(t(ce).count) : ""]
      ), Z("click", De, () => c()(s())), w(ne, De);
    };
    J(qe, (ne) => {
      t(te) >= 0 && u() ? ne(Re) : c() && ne(Ie, 1);
    });
  }
  var We = p(qe, 2);
  {
    var $e = (ne) => {
      var De = Nh();
      j(() => ge(De, "title", t(z) && t(te) < 0 ? "Show the cover in its folder" : null)), Z("click", De, () => g()(t(se))), w(ne, De);
    };
    J(We, (ne) => {
      t(L) && t(te) >= 0 || ne($e);
    });
  }
  var et = p(We, 2);
  {
    var ze = (ne) => {
      var De = Oh(), Ke = f(De);
      j(() => C(Ke, t(z) ? "Reset stack" : "Put back in stack")), Z("click", De, () => d()("reset")), w(ne, De);
    }, Be = /* @__PURE__ */ I(() => t(te) < 0 && u() && (t(z) || lh(u())));
    J(et, (ne) => {
      t(Be) && ne(ze);
    });
  }
  Ht(Te, (ne) => Kt?.(ne));
  var Ye = p(Te, 2);
  let bt, Mt;
  var Et = f(Ye);
  Ht(Et, (ne) => Kt?.(ne));
  var Ft = p(Ye, 2);
  let Vt, tn;
  var kt = f(Ft);
  Ht(kt, (ne) => Kt?.(ne));
  var Yt = p(Ft, 2);
  let Tt;
  var At = f(Yt);
  Ht(At, (ne) => Kt?.(ne)), pn(N, (ne) => b(O, ne), () => t(O)), j(
    (ne) => {
      F = je(N, 1, "glass pane svelte-5g1i2z", null, F, {
        resting: t(Ve),
        leaving: t(pt),
        still: v(),
        fixing: h()
      }), ge(N, "aria-label", t(B)), G = je(T, 1, "frames svelte-5g1i2z", null, G, { one: t(te) >= 0, moving: t(oe) !== null }), ke = Pt(T, "", ke, { inset: `${t(K) ?? ""}px ${t(D) ?? ""}px 84px` }), Oe = je(Te, 1, "glass actions svelte-5g1i2z", null, Oe, { narrow: t(L) }), C(Qe, ne), bt = je(Ye, 1, "lane svelte-5g1i2z", null, bt, { narrow: t(L) }), Mt = Pt(Ye, "", Mt, {
        width: "44px",
        left: `${(t(L) ? t(D) : (t(D) - R) / 2) ?? ""}px`
      }), ge(Et, "title", `${t(te) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(Et, "aria-label", t(te) >= 0 ? "Previous in this stack" : "Previous"), Et.disabled = t(te) >= 0 ? t(te) === 0 : !m(), Vt = je(Ft, 1, "lane svelte-5g1i2z", null, Vt, { narrow: t(L) }), tn = Pt(Ft, "", tn, {
        width: "44px",
        right: `${(t(L) ? t(D) : (t(D) - R) / 2) ?? ""}px`
      }), ge(kt, "title", `${t(te) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(kt, "aria-label", t(te) >= 0 ? "Next in this stack" : "Next"), kt.disabled = t(te) >= 0 ? t(te) === a().length - 1 : !_(), Tt = Pt(Yt, "", Tt, {
        width: "44px",
        right: `${(t(L) ? t(D) : (t(D) - R) / 2) ?? ""}px`
      }), ge(At, "title", t(te) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => t(ce)?.day ? Tr(t(ce).day, t(L) ? "short" : "long") : ""
    ]
  ), Z("click", Et, () => ut(-1)), Z("click", kt, () => ut(1)), Z("click", At, at), Pr(N, "clientWidth", (ne) => b(k, ne)), Pr(N, "clientHeight", (ne) => b(A, ne)), w(e, N), xt();
}
Ct(["click"]);
var jh = /* @__PURE__ */ P('<span class="err svelte-uzy12d"> </span>'), zh = /* @__PURE__ */ P('<span class="muted svelte-uzy12d"> </span>'), Fh = /* @__PURE__ */ P(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), qh = /* @__PURE__ */ P('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Bh(e, n) {
  yt(n, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await Ot.probe(), !0);
    } catch (v) {
      b(s, String(v), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = qh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var m = jh(), _ = f(m);
      j(() => C(_, t(s))), w(v, m);
    }, h = (v) => {
      var m = Zn(), _ = Je(m);
      {
        var y = (x) => {
          var k = zh(), A = f(k);
          j(
            (M) => C(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${M ?? ""}.`),
            [() => t(r).formats.join(" ")]
          ), w(x, k);
        }, g = (x) => {
          var k = Fh(), A = f(k), M = f(A), R = p(A, 2), L = f(R);
          j(
            (K) => {
              C(M, K), C(L, t(r).command);
            },
            [() => lt(t(r).worklist)]
          ), w(x, k);
        };
        J(_, (x) => {
          t(r).worklist === 0 ? x(y) : x(g, -1);
        });
      }
      w(v, m);
    };
    J(u, (v) => {
      t(s) ? v(d) : t(r) && v(h, 1);
    });
  }
  j(() => {
    i.disabled = t(a), C(c, t(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), w(e, l), xt();
}
Ct(["click"]);
var Hh = /* @__PURE__ */ P("<button> </button>"), Kh = /* @__PURE__ */ P('<p class="bad svelte-1xjbga"> </p>'), Yh = /* @__PURE__ */ P('<p class="muted svelte-1xjbga"> </p>'), Uh = /* @__PURE__ */ Ln('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Wh = /* @__PURE__ */ Ln('<path d="m4 4 8 8M12 4l-8 8"></path>'), Gh = /* @__PURE__ */ Ln('<circle cx="8" cy="8"></circle>'), Xh = /* @__PURE__ */ P('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Vh = /* @__PURE__ */ P('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Jh = /* @__PURE__ */ P(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Zh = /* @__PURE__ */ P('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Qh(e, n) {
  yt(n, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ I(() => t(a)?.state === "running"), u = /* @__PURE__ */ I(() => t(a)?.snapshot ? t(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => t(a)?.steps.find((Q) => Q.state === "failed"));
  Lt(() => {
    t(l) && (t(s) && !t(l).open ? t(l).showModal() : !t(s) && t(l).open && t(l).close());
  });
  async function h() {
    try {
      const Q = await Ot.rebuildStatus();
      b(a, Q, !0), b(o, null), Q.state === "done" && Q.started_at !== t(i) && (b(i, Q.started_at, !0), n.oncomplete?.());
    } catch (Q) {
      b(o, String(Q), !0);
    }
  }
  Sn(() => {
    h();
  }), Lt(() => {
    if (!t(c)) return;
    const Q = setInterval(h, 700);
    return () => clearInterval(Q);
  });
  async function v() {
    b(s, !0), b(o, null);
    try {
      b(a, await Ot.rebuild(), !0);
    } catch (Q) {
      b(o, String(Q), !0);
    }
  }
  var m = Zh(), _ = Je(m), y = f(_), g = f(y), x = p(y, 2);
  {
    var k = (Q) => {
      var ve = Hh();
      let ce;
      var we = f(ve);
      j(() => {
        ce = je(ve, 1, "link svelte-1xjbga", null, ce, { bad: t(a).state === "failed" }), C(we, t(c) ? "Show progress" : t(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", ve, () => b(s, !0)), w(Q, ve);
    };
    J(x, (Q) => {
      t(a) && t(a).state !== "idle" && Q(k);
    });
  }
  var A = p(_, 2), M = f(A), R = f(M), L = f(R), K = p(R, 2);
  {
    var D = (Q) => {
      var ve = Kh(), ce = f(ve);
      j(() => C(ce, t(o))), w(Q, ve);
    };
    J(K, (Q) => {
      t(o) && Q(D);
    });
  }
  var z = p(K, 2), B = f(z);
  {
    var V = (Q) => {
      var ve = Qt();
      j(() => C(ve, `${t(d) ? `Stopped at “${r[t(d).name] ?? t(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(Q, ve);
    }, O = (Q) => {
      var ve = Qt("The grid now matches your rules.");
      w(Q, ve);
    }, U = (Q) => {
      var ve = Qt("This can take a few minutes. You can close this and it carries on.");
      w(Q, ve);
    };
    J(B, (Q) => {
      t(a)?.state === "failed" ? Q(V) : t(a)?.state === "done" ? Q(O, 1) : t(c) && Q(U, 2);
    });
  }
  var ue = p(z, 2);
  {
    var de = (Q) => {
      var ve = Yh(), ce = f(ve);
      j(() => C(ce, t(a).error)), w(Q, ve);
    };
    J(ue, (Q) => {
      t(a)?.state === "failed" && Q(de);
    });
  }
  var ie = p(ue, 2);
  ct(ie, 21, () => t(a)?.steps ?? [], Gn, (Q, ve) => {
    var ce = Vh(), we = f(ce), Ce = f(we), Ne = f(Ce);
    {
      var ye = (Xe) => {
        var Ve = Uh();
        w(Xe, Ve);
      }, oe = (Xe) => {
        var Ve = Wh();
        w(Xe, Ve);
      }, pe = (Xe) => {
        var Ve = Gh();
        j(() => ge(Ve, "r", t(ve).state === "running" ? 4 : 2)), w(Xe, Ve);
      };
      J(Ne, (Xe) => {
        t(ve).state === "done" ? Xe(ye) : t(ve).state === "failed" ? Xe(oe, 1) : Xe(pe, -1);
      });
    }
    var H = p(we, 2), be = f(H), W = p(be), Pe = f(W), Ee = p(H, 2), xe = f(Ee), Le = p(Ee, 2);
    {
      var Ue = (Xe) => {
        var Ve = Xh(), Ge = p(f(Ve), 2), dt = f(Ge);
        j(
          (wt) => {
            Ve.open = t(ve).state === "failed", C(dt, wt);
          },
          [() => t(ve).log.join(`
`)]
        ), w(Xe, Ve);
      };
      J(Le, (Xe) => {
        t(ve).log.length && Xe(Ue);
      });
    }
    j(() => {
      je(ce, 1, co(t(ve).state), "svelte-1xjbga"), C(be, r[t(ve).name] ?? t(ve).name), C(Pe, `, ${t(ve).state ?? ""}`), C(xe, t(ve).seconds === null ? "" : t(ve).seconds + " s");
    }), w(Q, ce);
  });
  var fe = p(ie, 2);
  {
    var te = (Q) => {
      var ve = Jh(), ce = p(f(ve), 6), we = f(ce);
      j(() => C(we, `python -m photolib.restore_state ${t(u) ?? ""}`)), w(Q, ve);
    };
    J(fe, (Q) => {
      t(u) && Q(te);
    });
  }
  var _e = p(fe, 2), Ae = f(_e), se = f(Ae), me = p(Ae, 2);
  Bl(me), pn(A, (Q) => b(l, Q), () => t(l)), j(() => {
    y.disabled = t(c), C(g, t(c) ? "Applying…" : "Apply to grid"), C(L, t(a)?.state === "done" ? "Applied" : t(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(se, `${t(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", y, v), _t("close", A, () => b(s, !1)), Z("click", A, (Q) => Q.target === t(l) && b(s, !1)), Z("click", me, () => b(s, !1)), w(e, m), xt();
}
Ct(["click"]);
var $h = /* @__PURE__ */ P('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), hl = /* @__PURE__ */ P("<option> </option>"), ep = /* @__PURE__ */ P('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), tp = /* @__PURE__ */ P('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function np(e, n) {
  yt(n, !0);
  let r = ae(n, "candidate", 3, null), a = ae(n, "saving", 3, !1), s = ae(n, "counts", 3, null), o = ae(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ I(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), m = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : t(m) ? "Excludes these files." : "Keeps these files.";
    const M = s().candidate_excluded_paths - s().excluded_paths, R = Cn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!M) return "Changes nothing with your current rules.";
    const L = `${lt(Math.abs(M))} ${Math.abs(M) === 1 ? "file" : "files"} (${R})`;
    return M > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function y(M, R) {
    const L = { ...r(), [M]: R };
    if (M === "column") {
      const K = i[R] ?? ["="];
      K.includes(L.op) || (L.op = K[0]), L.value = d.has(R) ? 0 : "";
    }
    M === "op" && R === "is null" && (L.value = null), M === "value" && d.has(L.column) && (L.value = Number(R) || 0), n.onedit(L);
  }
  var g = Zn(), x = Je(g);
  {
    var k = (M) => {
      var R = $h(), L = f(R), K = f(L), D = p(L, 2);
      j((z) => C(K, `Showing ${z ?? ""}.`), [() => es(r()).toLowerCase()]), Z("click", D, function(...z) {
        n.onclear?.apply(this, z);
      }), w(M, R);
    }, A = (M) => {
      var R = tp(), L = f(R), K = f(L), D = f(K);
      D.value = D.__value = "exclude";
      var z = p(D);
      z.value = z.__value = "include";
      var B;
      ja(K);
      var V = p(K, 2);
      ct(V, 21, () => l, Gn, (oe, pe) => {
        var H = hl(), be = f(H), W = {};
        j(() => {
          C(be, c[t(pe)]), W !== (W = t(pe)) && (H.value = (H.__value = t(pe)) ?? "");
        }), w(oe, H);
      });
      var O;
      ja(V);
      var U = p(V, 2);
      ct(U, 21, () => t(h), Gn, (oe, pe) => {
        var H = hl(), be = f(H), W = {};
        j(() => {
          C(be, u[t(pe)]), W !== (W = t(pe)) && (H.value = (H.__value = t(pe)) ?? "");
        }), w(oe, H);
      });
      var ue;
      ja(U);
      var de = p(U, 2);
      {
        var ie = (oe) => {
          var pe = ep();
          j(() => Jr(pe, r().value ?? "")), Z("input", pe, (H) => y("value", H.currentTarget.value)), w(oe, pe);
        };
        J(de, (oe) => {
          t(v) && oe(ie);
        });
      }
      var fe = p(de, 2), te = f(fe);
      te.value = te.__value = "end";
      var _e = p(te);
      _e.value = _e.__value = "0";
      var Ae;
      ja(fe);
      var se = p(L, 2), me = f(se), Q = f(me), ve = f(Q), ce = p(Q, 2), we = f(ce), Ce = p(me, 2), Ne = f(Ce), ye = p(Ce, 2);
      j(
        (oe, pe, H) => {
          B !== (B = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", xa(K, r().decision ?? "exclude")), O !== (O = r().column) && (V.value = (V.__value = r().column) ?? "", xa(V, r().column)), ue !== (ue = r().op) && (U.value = (U.__value = r().op) ?? "", xa(U, r().op)), Ae !== (Ae = oe) && (fe.value = (fe.__value = oe) ?? "", xa(fe, oe)), C(ve, t(_)), ge(ce, "title", pe), C(we, H), Ce.disabled = a(), C(Ne, a() ? "Saving…" : t(m) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => av(r()),
          () => es(r())
        ]
      ), Z("change", K, (oe) => y("decision", oe.currentTarget.value)), Z("change", V, (oe) => y("column", oe.currentTarget.value)), Z("change", U, (oe) => y("op", oe.currentTarget.value)), Z("change", fe, (oe) => y("at", oe.currentTarget.value)), Z("click", Ce, function(...oe) {
        n.onconfirm?.apply(this, oe);
      }), Z("click", ye, function(...oe) {
        n.onclear?.apply(this, oe);
      }), w(M, R);
    };
    J(x, (M) => {
      r() && n.screen.rule === !1 ? M(k) : r() && M(A, 1);
    });
  }
  w(e, g), xt();
}
Ct(["click", "change", "input"]);
var rp = /* @__PURE__ */ P('<span class="svelte-aof9c2"> </span>'), ap = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), sp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), op = /* @__PURE__ */ P('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function lp(e, n) {
  yt(n, !0);
  let r = ae(n, "rules", 19, () => []), a = ae(n, "unmatched", 3, null), s = ae(n, "busy", 3, !1);
  var o = op(), l = f(o), i = p(f(l));
  {
    var c = (y) => {
      var g = rp(), x = f(g);
      j(() => C(x, r().length)), w(y, g);
    };
    J(i, (y) => {
      r().length && y(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  ct(v, 19, r, (y) => y.id, (y, g, x) => {
    var k = ap(), A = f(k), M = f(A), R = p(A, 2), L = f(R), K = p(R, 2);
    let D;
    var z = f(K), B = p(K, 2), V = f(B), O = p(B, 2), U = f(O), ue = p(U, 2), de = p(ue, 2);
    j(
      (ie, fe, te) => {
        C(M, t(x) + 1), ge(R, "title", t(g).predicate), C(L, ie), D = je(K, 1, "dec svelte-aof9c2", null, D, { exclude: t(g).decision === "exclude" }), C(z, t(g).decision === "exclude" ? "Exclude" : "Keep"), C(V, `${fe ?? ""} files · ${te ?? ""}`), U.disabled = s() || t(x) === 0, ge(U, "aria-label", `Move rule ${t(x) + 1} up`), ue.disabled = s() || t(x) === r().length - 1, ge(ue, "aria-label", `Move rule ${t(x) + 1} down`), de.disabled = s(), ge(de, "aria-label", `Delete rule ${t(x) + 1}`);
      },
      [
        () => es(t(g).term),
        () => lt(t(g).paths),
        () => Cn(t(g).bytes)
      ]
    ), Z("click", U, () => n.onmove(t(g), t(x) - 1)), Z("click", ue, () => n.onmove(t(g), t(x) + 1)), Z("click", de, () => n.ondelete(t(g))), w(y, k);
  });
  var m = p(v, 2);
  {
    var _ = (y) => {
      var g = sp(), x = p(f(g), 6), k = f(x);
      j((A, M) => C(k, `${A ?? ""} files · ${M ?? ""}`), [
        () => lt(a().paths),
        () => Cn(a().bytes)
      ]), w(y, g);
    };
    J(m, (y) => {
      a() && y(_);
    });
  }
  j(() => C(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(e, o), xt();
}
Ct(["click"]);
function ns(e) {
  return e.k ?? e.s;
}
function Xr(e) {
  const n = e.m ?? [e];
  return {
    key: ns(e),
    ids: n.map((r) => r.id),
    shas: n.map((r) => r.s)
  };
}
function ip(e, n) {
  const r = new Map(n.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || cp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function cp(e, n) {
  return e.length === n.length && e.every((r, a) => r === n[a]);
}
function pl(e, n) {
  const r = e.filter((a) => a.key !== n.key);
  return r.length === e.length ? [...e, n] : r;
}
function Es(e, n, r) {
  if (!r) {
    const s = new Set(n.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...n.filter((s) => !a.has(s.key))];
}
function up(e) {
  return {
    stacks: e.filter((n) => n.ids.length > 1).length,
    photos: e.reduce((n, r) => n + r.ids.length, 0)
  };
}
function dp(e) {
  const n = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${qi(e.stacking)} sort=${e.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function qi(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function fp(e, n) {
  const r = n.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return dp(e) + `
` + r;
}
function vp() {
  let e = [], n = [], r = 0, a = 0, s = "plain", o = null;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(l, i, c, u, d = null) {
      (l[0] !== e[0] || l.length < r || i !== a || c !== s || d !== o) && (n = [], r = 0, a = i, s = c, o = d), e = l, !(a <= 0) && (r = zi(n, e, r, a, u, s, o));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(l) {
      const i = Un(n, l, l);
      return i ? yn(e, n[i[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (l) => (l.days ?? []).filter((i) => i.month).map((i) => ({ day: i.day, top: l.top - l.lead }))
    ),
    /** The row an item is in. */
    rowOf: (l) => n[Bi(n, l)],
    /** The first item whose whole row is below `y`. */
    firstBelow(l) {
      const i = Un(n, l, l);
      if (!i) return -1;
      const c = n[i[0]];
      return (c.top < l ? n[i[0] + 1] ?? c : c).from;
    },
    step: (l, i, c, u) => hp({ rows: n, items: e, width: a, look: s }, l, i, c, u)
  };
}
function Bi(e, n) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= n ? r = s + 1 : a = s;
  }
  return r;
}
function hp({ rows: e, items: n, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Bi(e, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, g(e[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, g(e[d].top + l));
  else return null;
  const v = ua(e[d], n, r, a)[s - e[d].from], m = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: m };
  const _ = (x) => Math.max(x.x - m, m - x.x - x.w, 0);
  return { at: ua(e[h], n, r, a).reduce(
    (x, k) => _(k) < _(x) ? k : x
  ).index, goal: m };
  function g(x) {
    return Un(e, x, x)[0];
  }
}
function pp(e, n) {
  const r = e.map(({ day: i, top: c }, u) => ({ day: i, top: c, tall: Math.max(1, (e[u + 1]?.top ?? n) - c) })).filter((i) => i.day), a = r.map((i) => Math.log(i.tall)), s = Math.min(...a), o = Math.max(...a) - s || 1, l = [];
  return r.forEach(({ day: i, top: c }, u) => {
    const d = i.slice(0, 4);
    l.at(-1)?.year !== d && l.push({ year: d, months: Array(12).fill(null) }), l.at(-1).months[Number(i.slice(5, 7)) - 1] = { day: i, top: c, much: (a[u] - s) / o };
  }), l;
}
function gp(e, n) {
  const r = e.months.map((s, o) => ({ one: s, at: o })).filter(({ one: s }) => s), a = n < 0 ? ({ one: s }) => s.top : ({ at: s }) => Math.abs(s - n);
  return r.reduce((s, o) => a(o) < a(s) ? o : s).one;
}
const mp = 20;
function bp(e, n, r) {
  const a = [];
  for (const { day: l, top: i } of e) {
    const c = l?.slice(0, 4);
    !c || a.at(-1)?.year === c || a.push({ year: c, top: i, y: Math.min(1, i / n) * r });
  }
  const s = Math.min(mp, r / Math.max(1, a.length - 1));
  for (let l = 1; l < a.length; l++) a[l].y = Math.max(a[l].y, a[l - 1].y + s);
  let o = r;
  for (let l = a.length - 1; l >= 0; l--, o -= s) a[l].y = Math.min(a[l].y, o);
  return a;
}
function gl(e, n, r, a) {
  const s = e.findIndex((i) => i.y > a), o = s < 0 ? e.at(-1) : e[s - 1] ?? { top: 0, y: 0 }, l = s < 0 ? { top: n, y: r } : e[s];
  return l.y <= o.y ? o.top : o.top + (l.top - o.top) * (a - o.y) / (l.y - o.y);
}
var _p = /* @__PURE__ */ P("<span> </span>"), wp = /* @__PURE__ */ P("<i></i>"), yp = /* @__PURE__ */ P('<div><span class="year svelte-13u5rpl"> </span> <!></div>'), xp = /* @__PURE__ */ P('<div class="glass popover menu svelte-13u5rpl" role="presentation"><div class="grid svelte-13u5rpl" role="presentation"></div></div>'), kp = /* @__PURE__ */ P('<div class="dates svelte-13u5rpl" aria-hidden="true"><div role="presentation"></div> <div role="presentation"><strong class="svelte-13u5rpl"> </strong> <span class="muted svelte-13u5rpl"> </span></div> <!></div>');
function Sp(e, n) {
  yt(n, !0);
  let r = ae(n, "months", 19, () => []), a = ae(n, "hidden", 3, !1);
  const s = 700, o = 260, l = 24, i = 58, c = 12, u = 16;
  let d = /* @__PURE__ */ X(
    null
    // the day it was when the month last changed; null is undated
  ), h = /* @__PURE__ */ X(!1), v = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), y = /* @__PURE__ */ X(
    0
    // the edge, in px
  ), g = /* @__PURE__ */ X(
    null
    // the pointer, down the edge
  ), x = !1;
  const k = /* @__PURE__ */ I(() => t(v) ? pp(r(), document.documentElement.scrollHeight) : []), A = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), M = /* @__PURE__ */ I(() => t(y) > 0 ? bp(r(), t(A), t(y)) : []), R = /* @__PURE__ */ I(() => t(g) === null ? null : r().filter((W) => W.top <= U(t(g)) + 1).at(-1)), L = /* @__PURE__ */ I(() => t(m)?.day ?? t(R)?.day ?? t(d)), K = /* @__PURE__ */ I(() => ld(t(L))), D = /* @__PURE__ */ I(() => t(L)?.slice(0, 7) ?? "none");
  function z() {
    const W = n.dayAt(window.scrollY);
    return W !== void 0 && W?.slice(0, 7) !== t(d)?.slice(0, 7) && b(d, W, !0), W !== void 0;
  }
  Sn(() => {
    let W = 0;
    const Pe = () => {
      clearTimeout(W), window.scrollY > 0 && z() && b(h, !0);
    }, Ee = () => {
      clearTimeout(W), W = setTimeout(() => b(h, !1), s);
    };
    return window.addEventListener("scroll", Pe, { passive: !0 }), window.addEventListener("scrollend", Ee), () => {
      clearTimeout(W), clearTimeout(B), window.removeEventListener("scroll", Pe), window.removeEventListener("scrollend", Ee);
    };
  });
  let B = 0;
  function V() {
    clearTimeout(B), !(t(v) || r().length < 2) && (z(), b(v, !0));
  }
  function O() {
    x || (clearTimeout(B), b(m, null), B = setTimeout(() => b(v, !1), o));
  }
  function U(W) {
    const Pe = t(M).find((Ee) => Math.abs(Ee.y - W) <= u / 2);
    return Pe ? Pe.top : gl(t(M), t(A), t(y), W);
  }
  const ue = (W) => Math.max(0, Math.min(t(y), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function de(W) {
    W.button !== 0 || !t(M).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), x = !0, b(g, ue(W), !0), window.scrollTo(0, U(t(g))));
  }
  function ie(W) {
    const Pe = t(g);
    b(g, ue(W), !0), x && t(g) !== Pe && window.scrollTo(0, gl(t(M), t(A), t(y), t(g)));
  }
  function fe(W) {
    x = !1, W.pointerType !== "mouse" && b(g, null);
  }
  function te() {
    x || b(g, null);
  }
  function _e(W) {
    if (!t(
      v
      // on its way out
    )) return;
    const Pe = t(_).getBoundingClientRect(), Ee = Math.max(0, Math.min(t(k).length - 1, Math.floor((W.clientY - Pe.top) / l))), xe = Math.floor((W.clientX - Pe.left - i) / c);
    b(m, gp(t(k)[Ee], xe), !0);
  }
  function Ae(W) {
    W.button === 0 && (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), x = !0, _e(W), t(m) && window.scrollTo(0, t(m).top));
  }
  function se(W) {
    const Pe = t(m);
    _e(W), x && t(m) && t(m) !== Pe && window.scrollTo(0, t(m).top);
  }
  function me(W) {
    x = !1, W.pointerType !== "mouse" && O();
  }
  var Q = kp(), ve = f(Q);
  let ce;
  ct(ve, 21, () => t(M), (W) => W.year, (W, Pe) => {
    var Ee = _p();
    let xe, Le;
    var Ue = f(Ee);
    j(
      (Xe, Ve) => {
        xe = je(Ee, 1, "svelte-13u5rpl", null, xe, Xe), Le = Pt(Ee, "", Le, { top: `${t(Pe).y ?? ""}px` }), C(Ue, Ve);
      },
      [
        () => ({ here: t(D).startsWith(t(Pe).year) }),
        () => t(Pe).year.slice(2)
      ]
    ), w(W, Ee);
  });
  var we = p(ve, 2);
  let Ce;
  var Ne = f(we), ye = f(Ne), oe = p(Ne, 2), pe = f(oe);
  Ht(we, (W) => Kt?.(W));
  var H = p(we, 2);
  {
    var be = (W) => {
      var Pe = xp(), Ee = f(Pe);
      ct(Ee, 21, () => t(k), (xe) => xe.year, (xe, Le) => {
        var Ue = yp();
        let Xe;
        var Ve = f(Ue), Ge = f(Ve), dt = p(Ve, 2);
        ct(dt, 17, () => t(Le).months, Gn, (wt, pt) => {
          var rt = wp();
          let at, ut;
          j(
            (st) => {
              at = je(rt, 1, "svelte-13u5rpl", null, at, st), ut = Pt(rt, "", ut, { "--much": t(pt)?.much ?? 0 });
            },
            [
              () => ({
                none: !t(pt),
                here: t(pt)?.day.startsWith(t(D))
              })
            ]
          ), w(wt, rt);
        }), j(
          (wt) => {
            Xe = je(Ue, 1, "row svelte-13u5rpl", null, Xe, wt), C(Ge, t(Le).year);
          },
          [() => ({ here: t(D).startsWith(t(Le).year) })]
        ), w(xe, Ue);
      }), pn(Ee, (xe) => b(_, xe), () => t(_)), Ht(Pe, (xe) => Kt?.(xe)), _t("pointerenter", Pe, V), _t("pointerleave", Pe, O), Z("pointerdown", Ee, Ae), Z("pointermove", Ee, se), Z("pointerup", Ee, me), _t("pointercancel", Ee, me), ir(1, Pe, () => ia, () => ({ duration: 180 })), ir(2, Pe, () => ia, () => ({ duration: 110 })), w(W, Pe);
    };
    J(H, (W) => {
      t(v) && W(be);
    });
  }
  j(() => {
    ge(Q, "hidden", a()), ce = je(ve, 1, "edge svelte-13u5rpl", null, ce, {
      shown: (t(h) || t(g) !== null) && !t(v) && t(M).length > 1,
      using: t(g) !== null
    }), Ce = je(we, 1, "glass month svelte-13u5rpl", null, Ce, { shown: t(h) || t(v) || t(g) !== null }), C(ye, t(K).name), C(pe, t(K).year);
  }), Z("pointerdown", ve, de), Z("pointermove", ve, ie), Z("pointerup", ve, fe), _t("pointercancel", ve, fe), _t("pointerleave", ve, te), Pr(ve, "clientHeight", (W) => b(y, W)), _t("pointerenter", we, V), _t("pointerleave", we, O), w(e, Q), xt();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const $r = 256, ml = $r * $r / 2, Vr = 256, Ep = 128, Tp = 64, bl = 2, Mp = 2, Ap = 5e3, Rp = 8, Pp = 16, Cp = 4, Lp = 5, _l = 1, Ts = 13, Np = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Op = 3, Ip = 12, Dp = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
layout(location=3) in vec2 card; // how deep in its stack, -1 if in none; how much is drawn
uniform vec2 size;
uniform float spread; // above 0, shadows are being drawn and not photographs
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(card.y, look.w * 2.0) : card.y;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && card.x < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * look.xy + 0.5, look.z);
  deep = card.x;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, jp = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
uniform float frame;
out vec4 ink;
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
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  if (deep >= 0.0) {
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover);
}`;
function zp(e, n, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = n / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Fp(e, n, r, a, s) {
  const o = s ? r - n * (1 + _l) : n * _l;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function qp(e) {
  const n = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Dp], [e.FRAGMENT_SHADER, jp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(n, s);
  }
  return e.linkProgram(n), e.getProgramParameter(n, e.LINK_STATUS) ? n : null;
}
function Bp(e, n) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? qp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let m = 0, _ = !1, y = !1;
  a.useProgram(o);
  const g = (ye) => a.getUniformLocation(o, ye), x = g("size"), k = g("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ye of [0, 1, 2, 3])
    a.enableVertexAttribArray(ye), a.vertexAttribDivisor(ye, 1);
  a.enable(a.BLEND);
  const A = [];
  let M = 0, R = !1, L = 0, K = 0;
  function D() {
    for (; !y && !_ && !R && M < bl && M + A.length < bl + Mp; ) {
      const ye = n.next(Tp);
      if (!ye.length) break;
      for (const oe of ye) d.add(oe);
      B(ye);
    }
    y || M || A.length || (h.size && !_ && !K && L < Rp && (K = setTimeout(z, Ap * 2 ** Math.min(L++, 4))), n.idle());
  }
  function z() {
    clearTimeout(K), K = 0, R = !1;
    for (const ye of h) d.delete(ye);
    h.clear(), D();
  }
  async function B(ye) {
    M++;
    try {
      const oe = await fetch("/g?s=" + ye.join("."));
      if (!oe.ok) throw new Error(String(oe.status));
      const pe = new Uint8Array(await oe.arrayBuffer()), H = ye.filter((be, W) => pe[W] === 1);
      H.length && (A.push({ hashes: H, data: pe.subarray(ye.length) }), L = 0), ye.forEach((be, W) => pe[W] === 1 || h.add(be));
    } catch {
      for (const oe of ye) h.add(oe);
      R = !0;
    }
    M--, !y && (A.length && U(), D());
  }
  const V = [];
  let O = 0;
  function U() {
    !O && !y && (O = requestAnimationFrame(ue));
  }
  function ue() {
    if (O = 0, y) return;
    for (; V.length && a.getSyncParameter(V[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(V.shift());
    const ye = performance.now() + 2;
    let oe = !1;
    for (; A.length && !_ && V.length < Cp && performance.now() < ye; ) {
      const pe = A[0], H = m % Vr;
      if (H === 0 && !de()) break;
      const be = Math.min(Pp, pe.hashes.length, Vr - H);
      a.bindTexture(i, v[Math.floor(m / Vr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        H,
        $r,
        $r,
        be,
        l,
        pe.data.subarray(0, be * ml)
      );
      for (const W of pe.hashes.splice(0, be))
        u.set(W, m++), se.has(W) && (me = !0);
      pe.data = pe.data.subarray(be * ml), pe.hashes.length || A.shift(), V.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), oe = !0;
    }
    _ && (A.length = 0), oe && n.arrived(), A.length && U(), D();
  }
  function de() {
    if (v.length >= Ep)
      return _ = !0, !1;
    const ye = a.createTexture();
    return a.bindTexture(i, ye), a.texStorage3D(i, 1, l, $r, $r, Vr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ye), _ = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(ye), !0);
  }
  let ie = 0, fe = 0, te = 0, _e = 0, Ae = !0;
  const se = /* @__PURE__ */ new Set();
  let me = !1, Q = "", ve = null;
  function ce(ye) {
    const oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (oe === Q && ve === (ye === "framed") && !Ae) return !1;
    Q = oe, ve = ye === "framed";
    const { rim: pe, ink: H, drops: be, shine: W, dim: Pe } = Np[Q];
    return a.uniform1f(g("px"), _e), a.uniform4fv(g("rim"), pe), a.uniform3fv(g("shadow"), H), a.uniform3fv(g("drops"), be), a.uniform1f(g("shine"), W), a.uniform1f(g("dim"), Pe), a.uniform1f(g("frame"), ve ? Op * _e : 0), !0;
  }
  function we({ rows: ye, items: oe, width: pe, look: H, top: be, upward: W, vh: Pe, whole: Ee, between: xe }) {
    if (y || pe <= 0) return;
    const Le = window.devicePixelRatio || 1, Ue = Math.min(Pe * Lp, Math.ceil(Ee), Math.floor(c / Le));
    if (r.hidden = Ue <= 0, r.hidden) return;
    (Ue !== fe || pe !== te || Le !== _e) && (fe = Ue, te = pe, _e = Le, r.width = Math.round(pe * Le), r.height = Math.round(Ue * Le), r.style.width = pe + "px", r.style.height = Ue + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), Ae = !0), ce(H) && (Ae = !0);
    const Xe = Fp(be, Pe, fe, Ee, W), Ve = be - ie < Pe * (W ? 2 : 0.25) && ie > 0 || ie + fe - be - Pe < Pe * (W ? 0.25 : 2) && ie + fe < Ee;
    if (!Ae && (!Ve || Xe === ie)) return;
    Ae = !1, ie = Xe, r.style.transform = "translateY(" + ie + "px)";
    const Ge = [];
    let dt = 0;
    se.clear(), me = !1;
    const wt = (st, tt, nt, N, F, T, G, ke, Te) => {
      let Oe = u.get(st.s);
      Oe === void 0 && (se.add(st.s), Oe = u.get(tt.s), st = tt);
      const Fe = Oe === void 0 ? 0 : Math.floor(Oe / Vr), [ee, Me] = zp(st, T, G), Qe = Ge[Math.max(0, Te)] ??= /* @__PURE__ */ new Map();
      let qe = Qe.get(Fe);
      qe || Qe.set(Fe, qe = []), qe.push(
        N * Le,
        (F - ie) * Le,
        T * Le,
        G * Le,
        ee,
        Me,
        Oe === void 0 ? -1 : Oe % Vr,
        (Te < 0 ? 3 : 5) * Le,
        nt[0],
        nt[1],
        nt[2],
        Te,
        Math.min(ke, G) * Le
      ), dt++;
    }, pt = xe(ie, ie + fe);
    for (let st = pt ? pt[0] : 0; pt && st <= pt[1]; st++) {
      const tt = ye[st];
      for (const nt of ua(tt, oe, pe, H)) {
        const N = oe[nt.index], F = tt.height - nt.dy, T = tt.top + nt.dy, G = u.has(N.s) ? [0, 0, 0] : n.colour(N);
        if (!G) {
          se.add(N.s);
          continue;
        }
        const ke = Qs(H, N);
        wt(N, N, G, nt.x, T, nt.w, F, F, ke.length ? 0 : -1), ke.length && Fi(H, ke.length, nt.w, F).forEach(({ rest: Te }, Oe) => {
          const Fe = nt.w * (1 - Te.s) / 2, ee = -Te.y - F * (1 - Te.s) / 2;
          wt(ke[Oe], N, G, nt.x + Fe, T - ee, nt.w * Te.s, F * Te.s, ee + 6, Oe + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !dt) return;
    const rt = new Float32Array(dt * Ts);
    let at = 0;
    Ge.reverse();
    for (const st of Ge)
      for (const tt of st?.values() ?? [])
        rt.set(tt, at), at += tt.length;
    a.bufferData(a.ARRAY_BUFFER, rt, a.STREAM_DRAW);
    let ut = 0;
    for (const st of Ge)
      if (st) {
        if (Ge.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, Ip * Le);
          let tt = 0;
          for (const nt of st.values()) tt += nt.length;
          Ce(ut, tt);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, 0);
        for (const [tt, nt] of st)
          a.bindTexture(i, v[tt] ?? null), Ce(ut, nt.length), ut += nt.length;
      }
  }
  function Ce(ye, oe) {
    let pe = ye * 4;
    [4, 4, 3, 2].forEach((H, be) => {
      a.vertexAttribPointer(be, H, a.FLOAT, !1, Ts * 4, pe), pe += H * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, oe / Ts);
  }
  function Ne() {
    y = !0, clearTimeout(K), cancelAnimationFrame(O), A.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    y || (Ne(), n.lost());
  }), e.prepend(r), {
    paint: we,
    /** Whether a photograph's picture is here to draw. */
    has: (ye) => u.has(ye),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ye) => d.has(ye),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      L = 0, R ? z() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Ae = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return me && (Ae = !0), me;
    },
    destroy() {
      Ne(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const wl = 2500, Hp = 6e4, yl = 2, Kp = 200, xl = 0.5, Yp = 2, Up = 2, Wp = 3e3, Gp = 4, kl = 1, Ms = 2, Sl = 4, Xp = 3e7, El = 1.2, As = 110, Vp = 40, Jp = 2200, Yn = /* @__PURE__ */ new WeakMap();
function Zp(e) {
  return Yn.get(e).photo.getBoundingClientRect();
}
function Qp(e) {
  const { cards: n } = Yn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of n)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function $p(e, n, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", m = r.order ?? null, _ = 0, y = null, g = null, x = null, k = null, A = !1, M = !1, R = 0, L = 0, K = 0, D = r.onState || (() => {
  }), z = !0, B = 0, V = !1, O = !1;
  function U(E) {
    if (R <= 0) return;
    const q = s.length;
    if (h = zi(s, a, h, R, E, v, m), s.length > q) {
      const Y = s[s.length - 1];
      _ = Y.top + Y.height + zt;
      for (const re of s.slice(q)) o.push(...bh(re, a, R, v));
    }
    de();
  }
  function ue() {
    if (g === null || A || R <= 0 || h >= g) return 0;
    const E = s.length ? h / s.length : Math.max(1, R / xn), q = s.length ? _ / s.length : xn + zt, Y = Math.round((g - h) / E * q);
    return Math.max(0, Math.min(Y, Xp - _));
  }
  function de() {
    e.style.height = _ + ue() + "px", n.style.top = Math.max(0, _ - 1) + "px";
  }
  function ie() {
    return window.scrollY - e.offsetTop;
  }
  function fe(E) {
    for (const he of [c, i])
      for (let le = he.length - 1; le >= 0; le--)
        if (he[le].classList.contains("stacked") === E) return he.splice(le, 1)[0];
    const q = document.createElement("div");
    q.className = E ? "tile stacked" : "tile", q.tabIndex = -1;
    const Y = document.createElement("div");
    Y.className = "tile-photo";
    const re = document.createElement("img");
    return re.decoding = "async", re.draggable = !1, re.addEventListener("load", () => q.classList.add("loaded")), re.addEventListener("error", () => q.classList.add("missing")), Y.appendChild(re), q.appendChild(Y), Yn.set(q, { img: re, photo: Y, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function te(E, q, Y = !1) {
    const re = Yn.get(q);
    for (const he of [re.img, ...re.cards.map((le) => le.firstChild)])
      he.complete || he.removeAttribute("src");
    if (re.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), re.photo.style.backgroundImage = "", l.delete(E), re.kept = Y && !q.contains(document.activeElement), re.kept) {
      c.push(q);
      return;
    }
    q.remove(), i.push(q);
  }
  function _e(E) {
    const q = Yn.get(E);
    if (!q.asked) return;
    q.cards.slice(0, q.frames.length).every((re) => re.firstChild.complete) && E.classList.add("dealt");
  }
  function Ae(E, q) {
    const Y = Yn.get(E);
    for (; Y.cards.length < q; ) {
      const re = document.createElement("div");
      re.className = "print", re.hidden = !0;
      const he = document.createElement("img");
      he.decoding = "async", he.draggable = !1, he.fetchPriority = "low", he.addEventListener("load", () => {
        re.classList.add("in"), _e(E);
      }), he.addEventListener("error", () => _e(E)), re.appendChild(he), E.insertBefore(re, E.firstChild), re.style.setProperty("--deep", String(Y.cards.length + 1)), Y.cards.push(re);
    }
    Y.tally || (Y.tally = document.createElement("span"), Y.tally.className = "tally-chip", Y.tally.textContent = "0", Y.photo.appendChild(Y.tally));
  }
  function se(E, q, Y, re, he) {
    const le = Yn.get(E);
    Y.length && Ae(E, Y.length), E.classList.remove("dealt"), le.frames = Y, le.w = re, le.h = he;
    for (const He of le.cards)
      He.hidden || (He.hidden = !0, He.className = "print");
    le.tally && (le.tally.firstChild.data = String(q.n));
  }
  function me(E, q) {
    const Y = Fi(v, E.frames.length, E.w, E.h);
    E.frames.forEach((re, he) => {
      const le = E.cards[he];
      le.dataset.id = String(re.id), le.className = q ? "print" : "print prompt", le.style.setProperty("--rest", Q(Y[he].rest)), le.style.setProperty("--open", Q(Y[he].open)), le.hidden = !1, le.firstChild.src = "/t/" + re.s + ".webp";
    });
  }
  const Q = ({ y: E, s: q }) => `translateY(${E.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let ve = 0;
  function ce(E = ie()) {
    if (clearTimeout(ve), ve = 0, v === "plain" || !z) return;
    const q = window.innerHeight, Y = E - q / 2, re = Un(s, Y, Y + q * 2);
    if (re)
      for (let he = s[re[0]].from; he < s[re[1]].to; he++) {
        const le = Yn.get(l.get(he));
        if (!le || le.asked || (le.asked = !0, !le.frames.length)) continue;
        const He = l.get(he).classList.contains("backed");
        me(le, Ne === 0 && !le.kept && !He && Ve.has(he));
      }
  }
  let we = 0, Ce = 0, Ne = 0;
  function ye(E) {
    Ne < El ? ce(E) : (clearTimeout(ve), ve = setTimeout(() => {
      Ne = 0, ce();
    }, As));
  }
  function oe(E, q, Y, re, he, le) {
    let He = l.get(E);
    const gt = a[E];
    if (!He) {
      const Ut = Qs(v, gt);
      He = fe(Ut.length > 0), He.dataset.index = String(E);
      const Bt = Yn.get(He).img;
      se(He, gt, Ut, re, he), Bt.fetchPriority = le ? "high" : "low", He.classList.remove("loaded", "missing"), Bt.src = "/t/" + gt.s + ".webp";
      const Tn = d?.has(gt.s) ?? !1;
      He.classList.toggle("backed", Tn), Tn || u.push(E), r.fill && r.fill(He, gt), He.isConnected || e.appendChild(He), l.set(E, He);
    }
    He.style.width = re + "px", He.style.height = he + "px", He.style.transform = "translate(" + q + "px," + Y + "px)";
  }
  function pe(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function H(E, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (Yn.get(E).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function be() {
    K = 0;
    const E = performance.now() + Gp, q = [];
    for (const re of u) {
      const he = l.get(re);
      he && !he.classList.contains("loaded") && q.push(re);
    }
    q.sort((re, he) => Number(Ve.has(he)) - Number(Ve.has(re)));
    let Y = 0;
    for (; Y < q.length && performance.now() < E; ) {
      const re = q[Y++];
      H(l.get(re), a[re]);
    }
    u.length = 0;
    for (const re of q.slice(Y)) u.push(re);
    u.length && (K = requestAnimationFrame(be));
  }
  const W = /* @__PURE__ */ new Map(), Pe = [];
  let Ee = "";
  function xe(E, q) {
    const Y = o.length ? Un(o, E - q, E + q * 2) : null, re = Y ? Y.join() : "";
    if (re !== Ee) {
      Ee = re;
      for (const [he, le] of W)
        Y && he >= Y[0] && he <= Y[1] || (W.delete(he), le.remove(), Pe.push(le));
      for (let he = Y?.[0] ?? 0; Y && he <= Y[1]; he++) {
        if (W.has(he)) continue;
        const le = o[he], He = Pe.pop() ?? r.makeHead();
        He.dataset.head = String(he), He.style.width = le.w + "px", He.style.height = le.height + "px", He.style.transform = "translate(" + le.x + "px," + le.top + "px)", r.fillHead(He, le, Ue(le.at)), e.appendChild(He), W.set(he, He);
      }
    }
  }
  function Le() {
    for (const E of W.values())
      E.remove(), Pe.push(E);
    W.clear(), o.length = 0, Ee = "";
  }
  function Ue(E) {
    const q = yn(a, E, m);
    let Y = E + 1;
    for (; Y < a.length && yn(a, Y, m) === q; ) Y++;
    return a.slice(E, Y);
  }
  let Xe = 0;
  const Ve = /* @__PURE__ */ new Set();
  let Ge = 0, dt = 0;
  function wt(E, q, Y) {
    cancelAnimationFrame(Ge), Ge = 0;
    const re = Y || !d ? 1 / 0 : performance.now() + Up, he = s[E[0]].from, le = s[E[1]].to, He = [];
    for (const ht of l.keys()) (ht < he || ht >= le) && He.push(ht);
    const gt = [];
    for (let ht = E[0]; ht <= E[1]; ht++) gt.push(ht);
    const Ut = window.innerHeight, Bt = (ht) => ht.top < q + Ut && ht.top + ht.height > q, Tn = (ht) => Bt(ht) ? 0 : ht.top < q === V ? 1 : 2;
    gt.sort((ht, Jt) => Tn(s[ht]) - Tn(s[Jt]) || (V ? Jt - ht : ht - Jt)), Ve.clear();
    for (const ht of gt) {
      if (!Bt(s[ht])) break;
      for (let Jt = s[ht].from; Jt < s[ht].to; Jt++) Ve.add(Jt);
    }
    let cn = !1, Mn = 0;
    const yr = !at(q, Ut);
    for (const ht of gt) {
      const Jt = s[ht];
      if (!(l.has(Jt.from) && l.has(Jt.to - 1))) {
        if (!(yr && Bt(Jt)) && re < 1 / 0 && (cn = Mn++ >= Yp || performance.now() > re))
          break;
        for (let Ur = Jt.from; Ur < Jt.to && He.length; Ur++) {
          const Na = He.pop();
          te(Na, l.get(Na), !0);
        }
        pt(Jt, Bt(Jt));
      }
    }
    for (const ht of c) ht.remove();
    for (i.push(...c.splice(0)); He.length && !(cn ||= performance.now() > re); ) {
      const ht = He.pop();
      te(ht, l.get(ht));
    }
    cn && (Ge = requestAnimationFrame(() => rt())), u.length && !K && (K = requestAnimationFrame(be));
  }
  function pt(E, q) {
    for (const Y of ua(E, a, R, v))
      oe(Y.index, Y.x, E.top + Y.dy, Y.w, E.height - Y.dy, q);
  }
  function rt(E = !1) {
    if (!z) return;
    const q = window.innerHeight, Y = window.scrollY, re = Y - e.offsetTop, he = performance.now();
    if (Y !== we) {
      V = Y > 0 && Y < we;
      const Bt = Math.max(1, he - Ce);
      Ne += (Math.abs(Y - we) / Bt - Ne) * (1 - Math.exp(-Bt / Vp)), we = B = Y, Ce = he;
    } else he - Ce >= As && (Ne = 0);
    d?.paint({
      rows: s,
      items: a,
      width: R,
      look: v,
      top: re,
      upward: V,
      vh: q,
      whole: _,
      between: (Bt, Tn) => Un(s, Bt, Tn)
    }), xe(re, q);
    const le = at(re, q), He = le ? xl : V ? Ms : kl, gt = le ? xl : V ? kl : Ms, Ut = Un(s, re - q * He, re + q * (1 + gt));
    if (Ut) {
      if (Y !== Xe && (Xe = Y, Oe = V ? Math.max(0, s[Ut[0]].from - Kp) : s[Ut[0]].from), clearTimeout(dt), !E && Ne >= El && le) {
        clearTimeout(ve), dt = setTimeout(rt, As);
        return;
      }
      wt(Ut, re, E), ye(re);
    }
  }
  function at(E, q) {
    const Y = d && Un(s, E, E + q);
    if (!Y) return !1;
    const re = s[Y[0]].from, he = s[Y[1]].to;
    let le = 0;
    for (let He = re; He < he; He++) d.has(a[He].s) || le++;
    return le <= (he - re) * 0.1;
  }
  function ut(E = ie()) {
    return R <= 0 || !z ? !1 : _ - (E + window.innerHeight) < wl;
  }
  function st() {
    return r.readAhead && z && R > 0 && !A && a.length < Hp;
  }
  function tt() {
    st() ? F(!0) : d ? d.load() : nt();
  }
  function nt() {
    for (let E = 0; E < yl; E++) Qe();
  }
  let N = Promise.resolve();
  function F(E = !1) {
    return M || A || (M = !0, N = G(E)), N;
  }
  function T(E) {
    typeof E.stacks == "number" ? (g = E.stacks, x = typeof E.total == "number" ? E.total : null, k = E.stacked ?? null) : typeof E.total == "number" && (g = E.total);
  }
  async function G(E) {
    const q = L;
    let Y = !1;
    D({ loading: !E, count: a.length, exhausted: A, total: g, tiles: x, stacked: k });
    try {
      do {
        const re = await r.fetchPage(y);
        if (q !== L) return;
        for (const he of re.photos) a.push(he);
        y = re.next, A = y === null, T(re), U(A), d?.spoil(), rt(), d?.load(), D({ loading: !E, count: a.length, exhausted: A, total: g, tiles: x, stacked: k });
      } while (!A && ut());
    } catch (re) {
      Y = !0, q === L && D({ error: String(re) });
    } finally {
      q === L && (M = !1, D({ loading: !1, count: a.length, exhausted: A, total: g, tiles: x, stacked: k }), Y || tt());
    }
  }
  const ke = /* @__PURE__ */ new Set();
  let Te = 0, Oe = 0;
  function Fe(E) {
    for (let q = 0; q < a.length; q++) {
      Oe >= a.length && (Oe = 0);
      const Y = E(a[Oe]);
      if (Y) return Y;
      Oe++;
    }
    return null;
  }
  const ee = () => Fe(({ s: E }) => ke.has(E) || d?.has(E) ? null : E);
  function Me(E) {
    const q = /* @__PURE__ */ new Set(), Y = ({ s: le }) => !q.has(le) && !d.asked(le), re = (le) => Y(le) ? le.s : null, he = (le) => Qs(v, le).find(Y)?.s;
    for (const le of [re, he])
      for (let He; q.size < E && (He = Fe(le)); ) q.add(He);
    return [...q];
  }
  async function Qe() {
    if (!r.readAhead || Te >= yl) return;
    Te++;
    let E = 0;
    for (let q; z && !M && E < 3 && (q = ee()) !== null; ) {
      ke.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, ke.delete(q), await new Promise((Y) => setTimeout(Y, 1e3));
      }
    }
    Te--;
  }
  let qe = 0;
  function Re() {
    z && (B = window.scrollY, !qe && (qe = requestAnimationFrame(() => {
      qe = 0;
      const E = ie();
      rt(), ze && Ft(), ut(E) && F();
    })));
  }
  function Ie(E) {
    const q = Un(s, ie(), ie() + window.innerHeight), Y = [];
    if (q)
      for (const le of s.slice(q[0], q[1] + 1))
        for (let He = le.from; He < le.to; He++)
          Y.push({ id: a[He].id, at: He, offset: le.top - ie() });
    for (const [le, He] of Array.from(l)) te(le, He);
    s.length = 0, Le(), u.length = 0, h = 0, _ = 0, d?.spoil();
    let re = Y[0];
    if (E) {
      E();
      const le = new Map(a.flatMap((gt, Ut) => (gt.m ?? [gt]).map((Bt) => [Bt.id, Ut]))), He = Y.filter((gt) => le.has(gt.id)).map((gt) => ({ ...gt, at: le.get(gt.id), by: Math.abs(le.get(gt.id) - gt.at) }));
      re = He.reduce((gt, Ut) => Ut.by < gt.by ? Ut : gt, He[0]);
    }
    U(A);
    const he = re && s.find((le) => le.to > re.at);
    he && window.scrollY > 0 && window.scrollTo(0, he.top + e.offsetTop - re.offset), rt(!0), r.laid?.(), ut() && F();
  }
  async function We() {
    const E = ++L;
    M = !0, D({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const le = Un(s, ie(), ie() + window.innerHeight * (1 + Ms));
      return le ? s[le[1]].to : 0;
    }, Y = [];
    let re = null, he = !1;
    try {
      do {
        const le = await r.fetchPage(re);
        if (E !== L) return;
        Y.push(...le.photos), re = le.next, T(le);
      } while (re !== null && Y.length < q());
      M = !1, y = re, A = re === null, Ie(() => {
        a.length = 0;
        for (const le of Y) a.push(le);
      });
    } catch (le) {
      he = !0, E === L && D({ error: String(le) });
    } finally {
      E === L && (he && (M = !1), D({ loading: !1, count: a.length, exhausted: A, total: g, tiles: x, stacked: k }), he || tt());
    }
  }
  function $e() {
    if (!z) return;
    const E = e.clientWidth;
    E === R || E <= 0 || (R = E, Ie());
  }
  let et = !1, ze = null, Be = 0, Ye = null, bt = !1;
  function Mt(E, q) {
    const Y = e.getBoundingClientRect();
    return { x: E - Y.left, y: q - Y.top };
  }
  function Et(E) {
    Ye || (Ye = document.createElement("div"), Ye.className = "marquee", e.appendChild(Ye)), Ye.hidden = !1, Ye.style.width = E.right - E.left + "px", Ye.style.height = E.bottom - E.top + "px", Ye.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function Ft() {
    if (!ze) return;
    const { x: E, y: q } = Mt(ze.cx, ze.cy);
    if (!ze.live) {
      if (Math.abs(E - ze.ax) < Sl && Math.abs(q - ze.ay) < Sl) return;
      ze.live = !0, r.sweepStart(ze.index === null ? null : a[ze.index], ze.index);
    }
    const Y = {
      left: Math.min(ze.ax, E),
      right: Math.max(ze.ax, E),
      top: Math.min(ze.ay, q),
      bottom: Math.max(ze.ay, q)
    };
    Et(Y), r.sweepMove(ks(s, a, R, Y, v).map((re) => a[re]));
  }
  function Vt(E) {
    if (bt = !1, !et || E.button !== 0 || E.shiftKey) return;
    const { x: q, y: Y } = Mt(E.clientX, E.clientY), he = ks(s, a, R, { left: q, top: Y, right: q, bottom: Y }, v);
    ze = {
      ax: q,
      ay: Y,
      cx: E.clientX,
      cy: E.clientY,
      index: he.length ? he[0] : null,
      live: !1
    }, window.addEventListener("pointermove", tn), window.addEventListener("pointerup", kt), window.addEventListener("pointercancel", kt);
  }
  function tn(E) {
    ze && (ze.cx = E.clientX, ze.cy = E.clientY, !Be && (Be = requestAnimationFrame(() => {
      Be = 0, Ft();
    })));
  }
  function kt(E) {
    if (!ze) return;
    window.removeEventListener("pointermove", tn), window.removeEventListener("pointerup", kt), window.removeEventListener("pointercancel", kt), cancelAnimationFrame(Be), Be = 0, ze.cx = E.clientX, ze.cy = E.clientY, Ft();
    const q = ze.live;
    ze = null, Ye && (Ye.hidden = !0), q && (bt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Vt);
  function Yt(E) {
    const q = E.target.closest(".tile");
    if (q || !d) return q;
    const { x: Y, y: re } = Mt(E.clientX, E.clientY), [he] = ks(s, a, R, { left: Y, top: re, right: Y, bottom: re }, v);
    return he === void 0 ? null : (rt(!0), l.get(he) ?? null);
  }
  function Tt(E) {
    if (bt) {
      bt = !1;
      return;
    }
    const q = E.target.closest(".day");
    if (q) {
      r.head(o[Number(q.dataset.head)], E);
      return;
    }
    const Y = Yt(E);
    if (!Y || !e.contains(Y)) return;
    const re = Number(Y.dataset.index), he = a[re];
    he && r.activate && r.activate(he, E, Y, re);
  }
  e.addEventListener("click", Tt);
  function At(E) {
    const q = Yn.get(E.target.closest(".tile"));
    for (const Y of q?.cards ?? []) Y.classList.remove("prompt");
  }
  e.addEventListener("pointerover", At);
  function ne(E) {
    const q = r.menu && Yt(E);
    if (!q) return;
    const Y = Number(q.dataset.index);
    a[Y] && r.menu(a[Y], E, q, Y);
  }
  e.addEventListener("contextmenu", ne), window.addEventListener("scroll", Re, { passive: !0 });
  let De = 0;
  const Ke = new ResizeObserver(() => {
    clearTimeout(De), De = setTimeout($e, 100);
  });
  Ke.observe(e);
  const vt = new IntersectionObserver(
    (E) => {
      z && E.some((q) => q.isIntersecting) && F();
    },
    { rootMargin: "0px 0px " + wl + "px 0px" }
  );
  vt.observe(n);
  let qt = 3, nn = 0;
  function En() {
    !r.readAhead || qt-- <= 0 || (d = Bp(e, {
      next: (E) => z ? Me(E) : [],
      colour: pe,
      arrived: () => {
        d.freshen() && rt();
      },
      idle: nt,
      lost: () => {
        d = null, Ie(), tt(), nn = setTimeout(() => {
          En(), tt();
        }, Wp);
      }
    }));
  }
  return R = e.clientWidth, F(), En(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(E = null) {
      L++, m = E, M = !1;
      for (const [q, Y] of Array.from(l)) te(q, Y);
      a.length = 0, s.length = 0, Le(), u.length = 0, h = 0, _ = 0, y = null, g = null, x = null, k = null, A = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), rt(), F();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const q = typeof E == "number" ? E : null;
      q !== g && (g = q, de(), D({ total: g }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [E, q] of W) r.fillHead(q, o[E], Ue(o[E].at));
      if (r.fill)
        for (const [E, q] of l) r.fill(q, a[E]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(E, q = m) {
      E === v && q === m || (v = E, m = q, R = e.clientWidth, Ie(), tt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== z && (z = E, clearTimeout(ve), E && (window.scrollTo(0, B), $e(), rt(!0), O ? this.refresh() : ut() ? F() : tt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return O = !z, O ? Promise.resolve() : (N = We(), N);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const q = (re) => re.id === E || re.m?.some((he) => he.id === E);
      let Y = 0;
      for (; ; ) {
        for (; Y < a.length; Y++) if (q(a[Y])) return Y;
        if (A) return -1;
        const re = a.length;
        if (await F(), a.length === re) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const q = l.get(E);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), Jp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= h && !A; ) {
        const he = h;
        if (await F(), h === he) break;
      }
      const q = s.find((he) => he.to > E);
      if (!q) return null;
      const Y = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + q.top - Y)), rt(!0);
      const re = l.get(E);
      return re ? { item: a[E], tile: re } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      l.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      et = E;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(E) {
      const q = L, Y = yn(a, E, m);
      let re = E;
      for (; re > 0 && yn(a, re - 1, m) === Y; ) re--;
      for (; ; ) {
        const he = Ue(re), le = a.length;
        if (A || re + he.length < le - cs) return { from: re, day: Y, items: he };
        if (await F(), q !== L || a.length === le) return { from: E, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, q) {
      return a.slice(Math.min(E, q), Math.max(E, q) + 1);
    },
    destroy() {
      L++, z = !1, e.removeEventListener("click", Tt), e.removeEventListener("pointerover", At), e.removeEventListener("contextmenu", ne), clearTimeout(ve), e.removeEventListener("pointerdown", Vt), window.removeEventListener("pointermove", tn), window.removeEventListener("pointerup", kt), window.removeEventListener("pointercancel", kt), window.removeEventListener("scroll", Re), Ke.disconnect(), vt.disconnect(), clearTimeout(De), clearTimeout(dt), clearTimeout(nn), cancelAnimationFrame(Ge), cancelAnimationFrame(K), d?.destroy(), cancelAnimationFrame(Be), Ye?.remove();
    }
  };
}
var eg = /* @__PURE__ */ P('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Tl(e, n) {
  yt(n, !0);
  let r = ae(n, "key", 3, ""), a = ae(n, "total", 3, null), s = ae(n, "triage", 3, !1), o = ae(n, "look", 3, "plain"), l = ae(n, "active", 3, !0), i = ae(n, "dated", 3, null), c = ae(n, "byDay", 3, !0), u = ae(n, "excludedDirs", 19, () => []), d = ae(n, "selecting", 3, !1), h = ae(n, "selectedKeys", 19, () => []), v = ae(n, "onActivate", 3, () => {
  }), m = ae(n, "onMenu", 3, null), _ = ae(n, "onDay", 3, () => {
  }), y = ae(n, "onOverride", 3, async () => null), g = ae(n, "onExcludeFolder", 3, () => {
  }), x = ae(n, "onState", 3, () => {
  }), k = ae(n, "onSweepStart", 3, () => {
  }), A = ae(n, "onSweepMove", 3, () => {
  }), M = ae(n, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(null), K = /* @__PURE__ */ X(null), D = null, z = "";
  const B = /* @__PURE__ */ I(() => new Set(h())), V = { null: "exclude", exclude: "include", include: "clear" };
  function O(T) {
    const G = T.toLowerCase().startsWith(ca.toLowerCase()) ? T.slice(ca.length + 1) : T;
    return G.length > 64 ? "…" + G.slice(-64) : G;
  }
  function U(T) {
    const G = document.createElement("div");
    G.className = "tile-path", T.appendChild(G);
    const ke = document.createElement("button");
    ke.className = "chip", ke.type = "button", T.appendChild(ke);
    const Te = document.createElement("button");
    Te.className = "dirchip", Te.type = "button", Te.textContent = "Exclude folder", T.appendChild(Te);
  }
  function ue(T, G) {
    const ke = T.querySelector(".tile-path");
    ke && (ke.textContent = G.p ? O(G.p) : "");
    const Te = T.querySelector(".dirchip");
    if (Te) {
      const Fe = Ni(G.p ?? ""), ee = Fe !== "" && mo(u(), Fe);
      Te.hidden = Fe === "", Te.disabled = ee, Te.dataset.state = ee ? "exclude" : "none", Te.title = ee ? `Already excluded: ${Fe}` : `Exclude everything in ${Fe}, subfolders too`;
    }
    const Oe = T.querySelector(".chip");
    Oe && (Oe.dataset.state = G.o || "none", Oe.textContent = G.o === "exclude" ? "Excluded" : G.o === "include" ? "Kept" : "Exclude this file", Oe.title = G.o === "exclude" ? "You excluded this file. Click to keep it" : G.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const de = /* @__PURE__ */ I(() => c() ? i() : null), ie = vp();
  let fe = !0, te = !1;
  function _e() {
    return fe && t(R).clientWidth > 0 && (ie.update(D.itemsBetween(0, 1 / 0), t(R).clientWidth, o(), te, t(de)), fe = !1), ie;
  }
  const Ae = (T) => l() ? _e().dayAt(T) : void 0;
  let se = /* @__PURE__ */ X(
    []
    // for the date menu; none until the whole view has been read
  );
  function me() {
    fe = !0, t(de) && requestIdleCallback(() => {
      t(R) && t(de) && b(se, _e() && te ? ie.months() : []);
    });
  }
  let Q = null;
  function ve(T) {
    const G = T.target.closest(".tile");
    if (!G || T.ctrlKey || T.altKey || T.metaKey) return;
    const ke = Number(G.dataset.index);
    if (T.key === "Tab" && T.shiftKey) {
      t(K).tabIndex = -1, setTimeout(() => t(K).tabIndex = 0);
      return;
    }
    if (T.key === "Enter" || T.key === " " && d()) {
      T.preventDefault(), T.repeat || v()(D.at(ke).item, G, ke, T.shiftKey);
      return;
    }
    const Te = _e().step(ke, T.key, window.innerHeight - t(R).offsetTop, Q);
    Te && (T.preventDefault(), Q = Te.goal, Te.at !== ke && ce(Te.at));
  }
  async function ce(T) {
    we(T), D.at(T).tile || await D.walkTo(T), D.focus(T);
  }
  function we(T) {
    const { top: G, height: ke, lead: Te } = ie.rowOf(T), Oe = G - Te, Fe = ke + Te, ee = d() ? 78 : 14, Me = Oe + Fe + t(R).offsetTop + ee - window.innerHeight;
    window.scrollY > Oe ? window.scrollTo(0, Oe) : window.scrollY < Me && window.scrollTo(0, Me);
  }
  function Ce() {
    const T = _e().firstBelow(window.scrollY);
    T >= 0 && ce(T);
  }
  function Ne(T) {
    const G = T.target.closest(".tile"), ke = G && D.at(Number(G.dataset.index)).item;
    if (!ke) return;
    const Te = ke.d ? Tr(ke.d) : "No date";
    G.setAttribute("role", "button"), G.setAttribute("aria-label", ke.n > 1 ? `${Te}, stack of ${ke.n}` : Te);
  }
  function ye() {
    t(K).tabIndex = 0, t(K).addEventListener("focus", Ce), t(R).addEventListener("keydown", ve), t(R).addEventListener("pointerdown", () => Q = null), t(R).addEventListener("focusin", Ne);
  }
  function oe(T) {
    const G = document.createElement("span");
    G.className = "tick", T.appendChild(G);
  }
  function pe(T, G) {
    T.dataset.selected = t(B).has(ns(G)) ? "on" : "off";
  }
  function H() {
    const T = document.createElement("div");
    T.className = "day", T.setAttribute("role", "heading"), T.setAttribute("aria-level", "2");
    const G = document.createElement("button");
    G.type = "button", G.className = "day-name", G.tabIndex = -1;
    const ke = document.createElement("button");
    return ke.type = "button", ke.className = "day-all", ke.tabIndex = -1, T.append(G, ke), T;
  }
  function be(T, G, ke, Te) {
    const Oe = id(G, ke);
    T.replaceChildren(...["date", "weekday", "month", "year"].map((Fe) => {
      const ee = document.createElement("span");
      return ee.className = Fe, ee.textContent = Oe[Fe], ee;
    })), T.classList.toggle("first", ke), T.classList.toggle("leads", Te);
  }
  function W(T, { day: G, month: ke, w: Te, leads: Oe }, Fe) {
    const [ee, Me] = T.children;
    Pn.tiles ? be(ee, G, ke, Oe) : ee.replaceChildren(...cd(G, ke, Te).flatMap(([Ie, We], $e) => {
      const et = document.createElement("strong");
      return et.textContent = Ie, [$e ? " · " : "", et, We && " " + We];
    }));
    const Qe = G ? Tr(G) : "No date";
    ee.title = d() || !G ? "" : `See only ${Qe}`;
    const qe = d() ? Fe.filter((Ie) => t(B).has(ns(Ie))).length : 0, Re = qe ? qe === Fe.length ? "all" : "some" : "none";
    Me.dataset.state = Re, Me.title = Re === "all" ? "Deselect the whole day" : "Select the whole day", Me.setAttribute("aria-label", `Select the whole day, ${Qe}`), Me.setAttribute("aria-pressed", Re === "some" ? "mixed" : String(Re === "all"));
  }
  Sn(() => (D = $p(t(R), t(L), {
    fetchPage: (T) => n.fetchPage(T),
    thumbHash: Mi,
    average: $d,
    readAhead: !s(),
    extend: s() ? U : oe,
    fill: s() ? ue : pe,
    look: on(() => o()),
    order: on(() => t(de)),
    makeHead: H,
    fillHead: W,
    head: ({ day: T, at: G }, ke) => {
      const Te = ke.target.closest(".day-all") !== null;
      (Te || ke.target.closest(".day-name")) && _()(T, G, Te);
    },
    laid: me,
    menu: m() ? (T, G, ke, Te) => {
      G.preventDefault(), m()(T, ke, Te, G.clientX, G.clientY);
    } : null,
    onState: (T) => {
      te = T.exhausted ?? te, me(), x()(T);
    },
    sweepStart: (T, G) => k()(T, G),
    sweepMove: (T) => A()(T),
    sweepEnd: () => M()(),
    activate: async (T, G, ke, Te) => {
      if (G.target.closest(".dirchip")) {
        g()(T);
        return;
      }
      if (!G.target.closest(".chip")) {
        v()(T, ke, Te, G.shiftKey);
        return;
      }
      const Oe = V[T.o ?? "null"];
      T.o = await y()(T, Oe), ue(ke, T);
    }
  }), z = r(), D.setSweeping(d()), D.setActive(l()), s() || ye(), () => D?.destroy())), Lt(() => {
    D?.setSweeping(d());
  }), Lt(() => {
    const T = r(), G = a(), ke = l(), Te = o(), Oe = t(de);
    D && (D.setActive(ke), ke && (fe = !0, T !== z ? (z = T, b(se, []), D.setLook(Te), D.reset(Oe)) : D.setLook(Te, Oe), G !== null && D.setTotal(G)));
  });
  function Pe(T) {
    return D?.walkTo(T);
  }
  function Ee() {
    return D?.refresh();
  }
  function xe(T) {
    return D?.at(T);
  }
  function Le(T) {
    D?.focus(T);
  }
  async function Ue(T) {
    return await D?.indexOf(T) ?? -1;
  }
  function Xe(T) {
    D?.flash(T);
  }
  function Ve(T, G) {
    return D?.itemsBetween(T, G) ?? [];
  }
  async function Ge(T) {
    return await D?.dayAround(T) ?? { from: T, day: null, items: [] };
  }
  let dt = "";
  Lt(() => {
    const T = u().join(`
`);
    !D || T === dt || (dt = T, D.refill());
  });
  let wt = null, pt = !1;
  Lt(() => {
    const T = h(), G = d();
    !D || T === wt && G === pt || (wt = T, pt = G, D.refill());
  });
  var rt = {
    walkTo: Pe,
    refresh: Ee,
    tileAt: xe,
    focusTile: Le,
    indexOf: Ue,
    flash: Xe,
    itemsBetween: Ve,
    dayAround: Ge
  }, at = eg();
  _t("resize", an, () => fe = !0);
  var ut = Je(at);
  {
    var st = (T) => {
      {
        let G = /* @__PURE__ */ I(() => !l());
        Sp(T, {
          dayAt: Ae,
          get months() {
            return t(se);
          },
          get hidden() {
            return t(G);
          }
        });
      }
    };
    J(ut, (T) => {
      i() && T(st);
    });
  }
  var tt = p(ut, 2);
  pn(tt, (T) => b(K, T), () => t(K));
  var nt = p(tt, 2);
  let N;
  var F = f(nt);
  return pn(F, (T) => b(L, T), () => t(L)), pn(nt, (T) => b(R, T), () => t(R)), j(() => {
    ge(tt, "hidden", !l()), N = je(nt, 1, "canvas", null, N, { selecting: d(), framed: o() === "framed" }), ge(nt, "hidden", !l());
  }), w(e, at), xt(rt);
}
var tg = /* @__PURE__ */ P('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), ng = /* @__PURE__ */ P('<th class="num svelte-1v3p82v"> </th>'), rg = /* @__PURE__ */ Ln('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), ag = /* @__PURE__ */ P('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), sg = /* @__PURE__ */ Ln('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), og = /* @__PURE__ */ P('<button type="button" class="pick svelte-1v3p82v"> </button>'), lg = /* @__PURE__ */ P('<td class="num svelte-1v3p82v"> </td>'), ig = /* @__PURE__ */ P('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), cg = /* @__PURE__ */ P('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ug(e, n) {
  yt(n, !0);
  let r = ae(n, "rows", 19, () => []), a = ae(n, "rules", 19, () => []), s = ae(n, "root", 3, null), o = ae(n, "picked", 3, null), l = ae(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => n.screen.rule !== !1);
  function c(_) {
    const y = n.screen.id === 0 && a().find((g) => g.predicate === _.key)?.term;
    return y ? es(y) : n.screen.label ? n.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((_) => [
    _.key,
    n.screen.rule === !1 ? null : Oi(a(), n.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Zn(), v = Je(h);
  {
    var m = (_) => {
      var y = cg(), g = f(y), x = f(g), k = f(x);
      {
        var A = (z) => {
          var B = tg();
          w(z, B);
        };
        J(k, (z) => {
          t(i) && z(A);
        });
      }
      var M = p(k), R = f(M), L = p(M, 3);
      {
        var K = (z) => {
          var B = ng(), V = f(B);
          j(() => C(V, n.screen.heading[1])), w(z, B);
        };
        J(L, (z) => {
          n.screen.heading[1] && z(K);
        });
      }
      var D = p(g);
      ct(D, 21, r, Gn, (z, B, V) => {
        const O = /* @__PURE__ */ I(() => t(u).get(t(B).key));
        var U = ig();
        let ue;
        var de = f(U);
        {
          var ie = (oe) => {
            const pe = /* @__PURE__ */ I(() => l().has(t(B).key));
            var H = ag(), be = f(H);
            let W;
            var Pe = f(be);
            {
              var Ee = (xe) => {
                var Le = rg();
                w(xe, Le);
              };
              J(Pe, (xe) => {
                t(pe) && xe(Ee);
              });
            }
            j(
              (xe) => {
                W = je(be, 1, "check svelte-1v3p82v", null, W, { on: t(pe) }), ge(be, "aria-checked", t(pe)), ge(be, "aria-label", `Tick ${xe ?? ""}`);
              },
              [() => c(t(B))]
            ), Z("click", be, (xe) => {
              xe.stopPropagation(), n.oncheck(t(B), V, xe.shiftKey);
            }), w(oe, H);
          };
          J(de, (oe) => {
            t(i) && oe(ie);
          });
        }
        var fe = p(de), te = f(fe), _e = f(te);
        {
          var Ae = (oe) => {
            var pe = sg(), H = f(pe);
            j(() => {
              ge(pe, "aria-label", d[t(O)]), ge(H, "d", t(O) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(oe, pe);
          };
          J(_e, (oe) => {
            t(O) && oe(Ae);
          });
        }
        var se = p(te, 2);
        {
          var me = (oe) => {
            var pe = og(), H = f(pe);
            j(
              (be) => {
                ge(pe, "aria-pressed", o() === t(B).key), C(H, be);
              },
              [() => c(t(B))]
            ), w(oe, pe);
          }, Q = (oe) => {
            var pe = Qt();
            j((H) => C(pe, H), [() => c(t(B))]), w(oe, pe);
          };
          J(se, (oe) => {
            n.screen.sheet !== !1 ? oe(me) : oe(Q, -1);
          });
        }
        var ve = p(fe), ce = f(ve), we = p(ve), Ce = f(we), Ne = p(we);
        {
          var ye = (oe) => {
            var pe = lg(), H = f(pe);
            j(() => C(H, t(B).detail ?? "")), w(oe, pe);
          };
          J(Ne, (oe) => {
            n.screen.heading[1] && oe(ye);
          });
        }
        j(
          (oe, pe) => {
            ue = je(U, 1, "svelte-1v3p82v", null, ue, {
              picked: o() === t(B).key,
              clickable: n.screen.sheet !== !1
            }), je(te, 1, `mark ${t(O) ?? "" ?? ""}`, "svelte-1v3p82v"), ge(te, "title", d[t(O)] ?? ""), C(ce, oe), C(Ce, pe);
          },
          [() => lt(t(B).paths), () => Cn(t(B).bytes)]
        ), Z("click", U, () => n.onpick(t(B))), w(z, U);
      }), j(() => C(R, n.screen.heading[0] ?? "")), w(_, y);
    };
    J(v, (_) => {
      r().length && _(m);
    });
  }
  w(e, h), xt();
}
Ct(["click"]);
var dg = /* @__PURE__ */ Ln('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), fg = /* @__PURE__ */ P('<button class="menu svelte-1q6vvua"> </button>'), vg = /* @__PURE__ */ P('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), hg = /* @__PURE__ */ P('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Ml(e, n) {
  yt(n, !0);
  let r = ae(n, "error", 3, !1), a = ae(n, "action", 3, null), s = ae(n, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  Sn(() => (c(), i));
  var u = hg();
  let d;
  var h = f(u);
  {
    var v = (A) => {
      var M = dg();
      w(A, M);
    };
    J(h, (A) => {
      r() && A(v);
    });
  }
  var m = p(h, 2), _ = f(m), y = p(m, 2);
  {
    var g = (A) => {
      var M = fg(), R = f(M);
      j(() => C(R, a().label)), Z("click", M, () => {
        a().run(), s()();
      }), w(A, M);
    };
    J(y, (A) => {
      a() && A(g);
    });
  }
  var x = p(y, 2);
  {
    var k = (A) => {
      var M = vg();
      Z("click", M, () => s()()), w(A, M);
    };
    J(x, (A) => {
      r() && A(k);
    });
  }
  Ht(u, (A) => Kt?.(A)), j(() => {
    d = je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), C(_, n.text);
  }), _t("pointerenter", u, i), _t("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), ir(1, u, () => $a, () => ({ duration: 180 })), ir(2, u, () => $a, () => ({ duration: 120 })), w(e, u), xt();
}
Ct(["focusin", "focusout", "click"]);
var pg = /* @__PURE__ */ Ln('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), gg = /* @__PURE__ */ P('<button class="twisty svelte-pucy57"><!></button>'), mg = /* @__PURE__ */ P('<span class="twisty svelte-pucy57"></span>'), bg = /* @__PURE__ */ P('<span class="name root svelte-pucy57"> </span>'), _g = /* @__PURE__ */ P('<button class="name svelte-pucy57"> </button>'), wg = /* @__PURE__ */ P('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), yg = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), xg = /* @__PURE__ */ P('<div class="note svelte-pucy57"> </div>'), kg = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Sg = /* @__PURE__ */ P('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Eg = /* @__PURE__ */ P('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Tg(e, n) {
  yt(n, !0);
  let r = ae(n, "version", 3, 0), a = ae(n, "excludedDirs", 19, () => []), s = ae(n, "picked", 3, null), o = ae(n, "busy", 3, !1), l = /* @__PURE__ */ X(St(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set()));
  async function d(x) {
    b(c, new Set(t(c)).add(x), !0);
    const k = await n.onload(x), A = new Map(t(l)), M = new Set(t(u));
    k ? (A.set(x, k), M.delete(x)) : M.add(x), b(l, A, !0), b(u, M, !0), b(c, new Set([...t(c)].filter((R) => R !== x)), !0);
  }
  function h(x) {
    if (t(i).has(x)) {
      b(i, new Set([...t(i)].filter((k) => k !== x)), !0);
      return;
    }
    b(i, new Set(t(i)).add(x), !0), t(l).has(x) || d(x);
  }
  let v = -1;
  Lt(() => {
    const x = r();
    if (x !== v) {
      v = x, t(i).has(n.root) || b(i, new Set(t(i)).add(n.root), !0);
      for (const k of t(i)) d(k);
    }
  });
  const m = /* @__PURE__ */ I(() => {
    const x = [], k = (L, K, D, z, B, V) => {
      const O = t(l).get(L), U = t(i).has(L);
      if (x.push({
        key: L,
        name: K,
        depth: D,
        paths: z,
        bytes: B,
        deeper: V,
        expanded: U,
        here: O?.here ?? null,
        truncated: !!O?.truncated,
        loading: t(c).has(L),
        failed: t(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: mo(a(), L)
      }), !(!U || !O))
        for (const ue of O.children)
          k(ue.path, ue.name, D + 1, ue.paths, ue.bytes, ue.deeper);
    }, A = t(l).get(n.root), M = A ? A.children.reduce((L, K) => L + K.paths, 0) + A.here.paths : 0, R = A ? A.children.reduce((L, K) => L + K.bytes, 0) + A.here.bytes : 0;
    return k(n.root, n.root, 0, M, R, !0), x;
  }), _ = 8;
  var y = Eg(), g = p(f(y), 2);
  ct(g, 17, () => t(m), (x) => x.key, (x, k) => {
    var A = Sg(), M = Je(A);
    let R;
    var L = f(M);
    let K;
    var D = p(L, 2);
    {
      var z = (we) => {
        var Ce = gg(), Ne = f(Ce);
        {
          var ye = (pe) => {
            var H = Qt("…");
            w(pe, H);
          }, oe = (pe) => {
            var H = pg(), be = f(H);
            j(() => ge(be, "d", t(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(pe, H);
          };
          J(Ne, (pe) => {
            t(k).loading ? pe(ye) : pe(oe, -1);
          });
        }
        j(() => {
          ge(Ce, "aria-expanded", t(k).expanded), ge(Ce, "aria-label", `${t(k).expanded ? "Close" : "Open"} ${t(k).name ?? ""}`), ge(Ce, "title", t(k).expanded ? "Close" : "Open");
        }), Z("click", Ce, () => h(t(k).key)), w(we, Ce);
      }, B = (we) => {
        var Ce = mg();
        w(we, Ce);
      };
      J(D, (we) => {
        t(k).deeper ? we(z) : we(B, -1);
      });
    }
    var V = p(D, 2);
    {
      var O = (we) => {
        var Ce = bg(), Ne = f(Ce);
        j(() => C(Ne, t(k).key)), w(we, Ce);
      }, U = (we) => {
        var Ce = _g(), Ne = f(Ce);
        j(() => {
          ge(Ce, "title", `Show the kept files in ${t(k).key ?? ""}`), C(Ne, t(k).name);
        }), Z("click", Ce, () => n.onpick(t(k))), w(we, Ce);
      };
      J(V, (we) => {
        t(k).depth === 0 ? we(O) : we(U, -1);
      });
    }
    var ue = p(V, 2), de = f(ue), ie = p(ue, 2), fe = f(ie), te = p(ie, 2), _e = f(te);
    {
      var Ae = (we) => {
        var Ce = wg();
        j(() => {
          Ce.disabled = o() || t(k).excluded, ge(Ce, "aria-label", `Exclude ${t(k).name ?? ""}`), ge(Ce, "title", t(k).excluded ? "Already excluded" : `Exclude everything in ${t(k).key}, subfolders included. Saved at once.`);
        }), Z("click", Ce, () => n.onexclude(t(k))), w(we, Ce);
      };
      J(_e, (we) => {
        t(k).depth > 0 && we(Ae);
      });
    }
    var se = p(M, 2);
    {
      var me = (we) => {
        var Ce = yg();
        let Ne;
        j((ye) => Ne = Pt(Ce, "", Ne, ye), [
          () => ({
            "padding-left": `${Math.min(t(k).depth, _) * 11 + 24}px`
          })
        ]), w(we, Ce);
      }, Q = (we) => {
        var Ce = xg();
        let Ne;
        var ye = f(Ce);
        j(
          (oe, pe, H) => {
            Ne = Pt(Ce, "", Ne, oe), C(ye, `${pe ?? ""} files directly inside · ${H ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(t(k).depth, _) * 11 + 24}px`
            }),
            () => lt(t(k).here.paths),
            () => Cn(t(k).here.bytes)
          ]
        ), w(we, Ce);
      };
      J(se, (we) => {
        t(k).expanded && t(k).failed ? we(me) : t(k).expanded && t(k).here && t(k).here.paths > 0 && we(Q, 1);
      });
    }
    var ve = p(se, 2);
    {
      var ce = (we) => {
        var Ce = kg();
        let Ne;
        j((ye) => Ne = Pt(Ce, "", Ne, ye), [
          () => ({
            "padding-left": `${Math.min(t(k).depth, _) * 11 + 24}px`
          })
        ]), w(we, Ce);
      };
      J(ve, (we) => {
        t(k).truncated && we(ce);
      });
    }
    j(
      (we, Ce, Ne) => {
        R = je(M, 1, "row svelte-pucy57", null, R, {
          picked: s() === t(k).key,
          gone: t(k).excluded
        }), K = Pt(L, "", K, we), C(de, Ce), C(fe, Ne);
      },
      [
        () => ({ width: `${Math.min(t(k).depth, _) * 11}px` }),
        () => lt(t(k).paths),
        () => Cn(t(k).bytes)
      ]
    ), w(x, A);
  }), w(e, y), xt();
}
Ct(["click"]);
var Mg = /* @__PURE__ */ P('<button title="Back to its default">↺</button>'), Ag = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Rg = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Pg = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Cg = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Lg = /* @__PURE__ */ P('<li><code class="svelte-1hh0fwb"> </code> </li>'), Ng = /* @__PURE__ */ P(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Og = /* @__PURE__ */ P('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ig(e, n) {
  yt(n, !0);
  const r = "photos.glass", a = [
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
        ["headerSide", "Sides", 0, (O) => Math.floor(O / 2), 1],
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
  let i = /* @__PURE__ */ X(St(gd())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(St(Pi())), h = /* @__PURE__ */ X(St(window.innerWidth));
  const v = (O) => t(d) === "light" ? O.light : O.dark, m = (O) => O in Or ? Or : gr, _ = (O) => `rgba(${O.r}, ${O.g}, ${O.b}, ${O.a})`, y = /* @__PURE__ */ I(() => JSON.stringify(t(i), null, 2));
  Sn(() => {
    const O = localStorage.getItem(r);
    if (O)
      try {
        b(i, ms(JSON.parse(O)), !0);
        return;
      } catch {
      }
    po();
  });
  function g(O) {
    b(i, ms({ ...t(i), ...O }), !0), localStorage.setItem(r, JSON.stringify(t(i))), b(u, !1);
  }
  function x(O) {
    b(i, ms(O), !0), localStorage.setItem(r, JSON.stringify(t(i))), b(u, !1);
  }
  function k(O) {
    g({ [O]: m(O)[O] });
  }
  function A() {
    b(d, Ci(t(d) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(t(y)), b(u, !0);
  }
  var R = Og();
  let L;
  var K = f(R), D = p(f(K), 4), z = f(D), B = p(K, 2);
  {
    var V = (O) => {
      var U = Ng();
      {
        const W = (Ee, xe = vn, Le = vn, Ue = vn) => {
          var Xe = Mg();
          let Ve;
          j(() => {
            Ve = je(Xe, 1, "undo svelte-1hh0fwb", null, Ve, { idle: !Le() }), ge(Xe, "aria-label", `Reset ${xe() ?? ""}`);
          }), Z("click", Xe, function(...Ge) {
            Ue()?.apply(this, Ge);
          }), w(Ee, Xe);
        };
        var ue = p(f(U), 2);
        ct(ue, 17, () => a, Gn, (Ee, xe) => {
          var Le = Rg(), Ue = f(Le), Xe = f(Ue), Ve = p(Ue, 2), Ge = f(Ve), dt = p(Ve, 2);
          ct(dt, 17, () => t(xe).rows, Gn, (wt, pt) => {
            var rt = /* @__PURE__ */ I(() => jr(t(pt), 5));
            let at = () => t(rt)[0], ut = () => t(rt)[1], st = () => t(rt)[2], tt = () => t(rt)[3], nt = () => t(rt)[4];
            const N = /* @__PURE__ */ I(() => t(i)[at()] !== m(at())[at()]), F = /* @__PURE__ */ I(() => typeof tt() == "function" ? tt()(t(h)) : tt());
            var T = Ag();
            let G;
            var ke = f(T), Te = f(ke), Oe = p(ke, 2), Fe = p(Oe, 2), ee = p(Fe, 2);
            W(ee, ut, () => t(N), () => () => k(at())), j(() => {
              G = je(T, 1, "row svelte-1hh0fwb", null, G, { moved: t(N) }), C(Te, ut()), ge(Oe, "min", st()), ge(Oe, "max", t(F)), ge(Oe, "step", nt()), ge(Oe, "aria-label", ut()), Jr(Oe, t(i)[at()]), ge(Fe, "min", st()), ge(Fe, "max", t(F)), ge(Fe, "step", nt()), ge(Fe, "aria-label", `${ut() ?? ""} value`), Jr(Fe, t(i)[at()]);
            }), Z("input", Oe, (Me) => g({ [at()]: Number(Me.currentTarget.value) })), Z("input", Fe, (Me) => g({ [at()]: Number(Me.currentTarget.value) })), w(wt, T);
          }), j(() => {
            C(Xe, t(xe).title), C(Ge, t(xe).note);
          }), w(Ee, Le);
        });
        var de = p(ue, 2), ie = f(de), fe = p(de, 2), te = f(fe), _e = p(fe, 2);
        ct(_e, 17, () => pd, Gn, (Ee, xe) => {
          const Le = /* @__PURE__ */ I(() => v(t(xe))), Ue = /* @__PURE__ */ I(() => t(i)[t(Le)]), Xe = /* @__PURE__ */ I(() => t(xe).base[t(Le)]);
          var Ve = Cg(), Ge = f(Ve), dt = f(Ge), wt = p(dt), pt = f(wt), rt = p(Ge, 2), at = f(rt), ut = p(rt, 2);
          ct(ut, 17, () => o, Gn, (N, F) => {
            var T = /* @__PURE__ */ I(() => jr(t(F), 3));
            let G = () => t(T)[0], ke = () => t(T)[1], Te = () => t(T)[2];
            const Oe = /* @__PURE__ */ I(() => t(Ue)[G()] !== t(Xe)[G()]);
            var Fe = Pg();
            let ee;
            var Me = f(Fe), Qe = f(Me), qe = p(Me, 2), Re = p(qe, 2), Ie = p(Re, 2);
            W(Ie, ke, () => t(Oe), () => () => g({
              [t(Le)]: { ...t(Ue), [G()]: t(Xe)[G()] }
            })), j(() => {
              ee = je(Fe, 1, "row svelte-1hh0fwb", null, ee, { moved: t(Oe) }), C(Qe, ke()), ge(qe, "max", Te()), ge(qe, "step", Te() === 1 ? 0.01 : 1), ge(qe, "aria-label", `${t(d) ?? ""} ${s[t(xe).dark].title ?? ""} ${ke() ?? ""}`), Jr(qe, t(Ue)[G()]), ge(Re, "max", Te()), ge(Re, "step", Te() === 1 ? 0.01 : 1), ge(Re, "aria-label", `${t(d) ?? ""} ${s[t(xe).dark].title ?? ""} ${ke() ?? ""} value`), Jr(Re, t(Ue)[G()]);
            }), Z("input", qe, (We) => g({
              [t(Le)]: {
                ...t(Ue),
                [G()]: Number(We.currentTarget.value)
              }
            })), Z("input", Re, (We) => g({
              [t(Le)]: {
                ...t(Ue),
                [G()]: Number(We.currentTarget.value)
              }
            })), w(N, Fe);
          });
          var st = p(ut, 2);
          let tt;
          var nt = f(st);
          j(
            (N, F) => {
              C(dt, `${s[t(xe).dark].title ?? ""} `), C(pt, t(d)), C(at, s[t(xe).dark].note), tt = Pt(st, "", tt, N), C(nt, F);
            },
            [
              () => ({ background: _(t(Ue)) }),
              () => _(t(Ue))
            ]
          ), w(Ee, Ve);
        });
        var Ae = p(_e, 2), se = p(f(Ae), 4);
        let Pe;
        var me = f(se), Q = f(me), ve = p(me, 2);
        W(ve, () => "Blur at the edge", () => t(i).blurEdge !== Or.blurEdge, () => () => k("blurEdge"));
        var ce = p(Ae, 2), we = p(f(ce), 4);
        ct(we, 21, () => l, Gn, (Ee, xe) => {
          var Le = /* @__PURE__ */ I(() => jr(t(xe), 2));
          let Ue = () => t(Le)[0], Xe = () => t(Le)[1];
          var Ve = Lg(), Ge = f(Ve), dt = f(Ge), wt = p(Ge);
          j(() => {
            C(dt, Ue()), C(wt, ` — ${Xe() ?? ""}`);
          }), w(Ee, Ve);
        });
        var Ce = p(ce, 2), Ne = p(f(Ce), 4), ye = f(Ne), oe = p(ye, 2), pe = p(oe, 2), H = f(pe), be = p(Ne, 2);
        j(() => {
          C(ie, `The five colours below are per theme, and you are editing the ${t(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(te, `Edit the ${t(d) === "dark" ? "light" : "dark"} colours`), Pe = je(se, 1, "row toggle svelte-1hh0fwb", null, Pe, { moved: t(i).blurEdge !== Or.blurEdge }), Zu(Q, t(i).blurEdge), C(H, t(u) ? "Copied" : "Copy"), Jr(be, t(y));
        }), Z("click", fe, A), Z("change", Q, (Ee) => g({ blurEdge: Ee.currentTarget.checked })), Z("click", ye, () => x(gr)), Z("click", oe, () => x(Or)), Z("click", pe, M);
      }
      w(O, U);
    };
    J(B, (O) => {
      t(c) && O(V);
    });
  }
  j(() => {
    L = je(R, 1, "tuner svelte-1hh0fwb", null, L, { folded: !t(c) }), ge(D, "title", t(c) ? "Fold away" : "Open"), C(z, t(c) ? "–" : "+");
  }), mi("innerWidth", (O) => b(h, O, !0)), Z("click", D, () => b(c, !t(c))), w(e, R), xt();
}
Ct(["click", "input", "change"]);
function Rs(e, n, r, a) {
  const s = e + n;
  return s < 0 || s >= r && a ? null : s;
}
var Dg = /* @__PURE__ */ P('<button><span class="n svelte-1n46o8q"> </span> </button>'), jg = /* @__PURE__ */ P("<h2> </h2>"), zg = /* @__PURE__ */ P('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Fg = /* @__PURE__ */ P('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), qg = /* @__PURE__ */ P('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Bg = /* @__PURE__ */ P('<div class="tablehead svelte-1n46o8q"><!></div>'), Hg = /* @__PURE__ */ P('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Kg = /* @__PURE__ */ P("<!> <!> <!>", 1), Yg = /* @__PURE__ */ P('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Ug = /* @__PURE__ */ P('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Wg = /* @__PURE__ */ P(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Gg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Xg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Vg = /* @__PURE__ */ P('<div class="empty svelte-1n46o8q"><!></div>'), Jg = /* @__PURE__ */ P('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Zg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Qg = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), $g = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), e1 = /* @__PURE__ */ P('<div class="nothing svelte-1n46o8q"><!></div>'), t1 = /* @__PURE__ */ P('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function n1(e, n) {
  yt(n, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(St([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), m = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), y = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X(!1), x = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(!1), A = /* @__PURE__ */ X(St({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), M = /* @__PURE__ */ X(null), R = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(0), K = /* @__PURE__ */ X(null), D = /* @__PURE__ */ X(St({})), z = /* @__PURE__ */ X("newest");
  const B = /* @__PURE__ */ I(() => t(z) === "newest" || t(z) === "oldest");
  let V = /* @__PURE__ */ X(St(ud())), O = /* @__PURE__ */ X(St(yv())), U = /* @__PURE__ */ X(null), ue = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(null), ie = /* @__PURE__ */ X(null), fe = /* @__PURE__ */ X(St({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const te = /* @__PURE__ */ I(() => t(de) ? t(ie) : t(ue)), _e = /* @__PURE__ */ I(() => t(de) ? t(fe) : t(A));
  let Ae = /* @__PURE__ */ X(null), se = /* @__PURE__ */ X(!1), me = /* @__PURE__ */ X(St([])), Q = /* @__PURE__ */ X(null), ve = null;
  const ce = /* @__PURE__ */ I(() => nl[t(s)]), we = /* @__PURE__ */ I(() => t(ce).table !== !1), Ce = /* @__PURE__ */ I(() => t(we) || t(ce).tree === !0), Ne = /* @__PURE__ */ I(() => t(ce).sheet !== !1 && (t(c) !== null || !t(Ce))), ye = /* @__PURE__ */ I(() => ({
    sort: t(z),
    ...ol(t(O)),
    ...Object.fromEntries(Object.entries(t(D)).filter(([, S]) => S.length > 0))
  })), oe = /* @__PURE__ */ I(() => t(D).kind?.length ? { kind: t(D).kind } : {}), pe = /* @__PURE__ */ I(() => ({
    sort: "oldest",
    day: t(de)?.day,
    ...ol(t(O)),
    ...t(oe)
  })), H = /* @__PURE__ */ I(() => t(O).on ? t(O).look : "plain"), be = /* @__PURE__ */ I(() => t(me).map((S) => S.key)), W = /* @__PURE__ */ I(() => up(t(me))), Pe = /* @__PURE__ */ I(() => qi(t(O)));
  Lt(() => {
    t(Pe), on(() => {
      b(me, [], !0), t(
        R
        // it would bring back stacks that are gone
      )?.undo && b(R, null);
    });
  }), Lt(() => {
    t(ye), on(() => {
      b(Q, null);
    });
  });
  const Ee = /* @__PURE__ */ I(() => t(a) === "grid" ? `grid:${JSON.stringify(t(ye))}` : `triage:${t(s)}:${JSON.stringify(t(c))}`), xe = /* @__PURE__ */ I(() => t(ce).rule === !1 || t(u).size === 0 ? [] : t(l).filter((S) => t(u).has(S.key)).map((S) => t(ce).toRule(S, t(o))).filter((S) => S && Oi(t(h)?.rules ?? [], S) !== "exclude")), Le = /* @__PURE__ */ I(() => (t(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ue = rd();
  function Xe(S, $ = null) {
    const { text: Se, again: Ze } = $v(S), mt = new Set(t(M)?.retries);
    $ && Ze && mt.add($), b(M, { text: Se, retries: mt }, !0);
  }
  function Ve() {
    const { retries: S } = t(M);
    b(M, null);
    for (const $ of S) $();
  }
  async function Ge(S, $ = null) {
    try {
      return t(M)?.retries.size || b(M, null), await S();
    } catch (Se) {
      return Xe(Se, $), null;
    }
  }
  function dt(S, { undo: $ = null } = {}) {
    b(R, { text: S, undo: $ }, !0);
  }
  const wt = () => t(te)?.refresh();
  async function pt(S) {
    const $ = await S;
    return t(M)?.retries.has(wt) && b(M, null), $;
  }
  function rt({ error: S, ...$ }) {
    return S && Xe(S, wt), $;
  }
  const at = ad(
    () => {
      b(g, !0), Ge(async () => {
        const S = t(c), $ = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: Se, value: Ze } = await Ue(() => Ot.counts(S, $));
        Se || (b(h, Ze, !0), b(v, S, !0));
      }).finally(() => {
        b(g, !1);
      });
    },
    220
  );
  async function ut() {
    b(m, "loading");
    const S = await Ge(() => Ot.files());
    b(m, S, !0), b(y, !1), b(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function st(S = !1) {
    if (t(a) !== "triage" || !t(we)) {
      b(l, [], !0);
      return;
    }
    b(k, !0);
    const $ = t(ce).name === "source_folder" && t(o) ? { root: t(o) } : {};
    S && ($.live = "1");
    const Se = await Ge(() => Ot.screen(t(ce).name, $));
    b(l, Se?.rows ?? [], !0), b(k, !1);
  }
  let tt = !1;
  Lt(() => {
    t(s), t(a), on(() => {
      b(i, null), b(c, null), b(o, null), G(), t(a) === "triage" && (st(), at.now(), tt || (tt = !0, ut()));
    });
  }), Lt(() => {
    t(o), on(() => {
      t(a) === "triage" && (G(), st());
    });
  });
  async function nt() {
    await Ge(
      async () => {
        b(K, await Ot.facets(), !0);
      },
      nt
    );
  }
  Sn(nt), Lt(() => {
    if (!t(K)) return;
    const S = t(K).stacking?.levels ?? [];
    on(() => {
      const $ = xv(t(O), S);
      $ !== t(O) && b(O, sl($), !0);
    });
  });
  function N(S, $) {
    b(D, { ...t(D), [S]: $ }, !0);
  }
  function F(S) {
    if (t(ce).sheet !== !1) {
      if (t(ce).drill && !t(o)) {
        b(i, S.key, !0), b(
          c,
          {
            ...t(ce).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, S.key, !0), at();
        return;
      }
      b(i, S.key, !0), b(
        c,
        {
          ...t(ce).toRule(S, t(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), at();
    }
  }
  function T(S, $, Se) {
    const Ze = new Set(t(u)), mt = !Ze.has(S.key), sn = Se && t(d) !== null ? t(l).findIndex((Rt) => Rt.key === t(d)) : -1, [gn, It] = sn < 0 ? [$, $] : sn < $ ? [sn, $] : [$, sn];
    for (let Rt = gn; Rt <= It; Rt++)
      mt ? Ze.add(t(l)[Rt].key) : Ze.delete(t(l)[Rt].key);
    b(u, Ze, !0), b(d, S.key, !0);
  }
  function G() {
    b(u, /* @__PURE__ */ new Set(), !0), b(d, null);
  }
  function ke(S) {
    b(c, S, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), at();
  }
  function Te(S = !1) {
    b(c, null), b(i, null), S && b(o, null), at.now();
  }
  async function Oe() {
    b(
      y,
      !0
      // the distinct-content number now says so on its face
    ), hu(L), await st(), at.now();
  }
  async function Fe() {
    if (!t(c)) return;
    b(x, !0);
    const S = t(c).at === "end" ? void 0 : 0, $ = await Ge(() => Ot.addRule(
      {
        column: t(c).column,
        op: t(c).op,
        value: t(c).value,
        decision: t(c).decision ?? "exclude",
        note: `screen ${t(ce).id} ${t(ce).title}`
      },
      S
    ));
    b(x, !1), $ && (b(c, null), b(i, null), await Oe());
  }
  async function ee() {
    const S = t(xe);
    if (!S.length) {
      G();
      return;
    }
    b(x, !0);
    for (const $ of S)
      if (!await Ge(() => Ot.addRule({
        column: $.column,
        op: $.op,
        value: $.value,
        decision: "exclude",
        note: `screen ${t(ce).id} ${t(ce).title}`
      }))) break;
    b(x, !1), G(), b(c, null), b(i, null), await Oe();
  }
  async function Me(S) {
    if (!S || mo(t(Le), S)) return;
    b(x, !0);
    const $ = await Ge(() => Ot.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${t(ce).id} ${t(ce).title}`
    }));
    b(x, !1), $ && await Oe();
  }
  const Qe = (S) => Me(Ni(S.p ?? "")), qe = (S) => Me(S.key);
  async function Re(S) {
    b(x, !0), await Ge(() => Ot.deleteRule(S.id)), b(x, !1), await Oe();
  }
  async function Ie(S, $) {
    b(x, !0), await Ge(() => Ot.moveRule(S.id, $)), b(x, !1), await Oe();
  }
  async function We() {
    await Ge(async () => {
      b(K, await Ot.facets(), !0);
    });
  }
  async function $e(S, $) {
    const Se = await Ge(() => Ot.override(S.s, $));
    return Se ? (b(y, !0), at(), Se.decision) : S.o ?? null;
  }
  async function et(S) {
    if (t(a) !== "grid") return Ot.page(t(c), S);
    const $ = t(Ee), Se = S ? 1e3 : 200, Ze = await pt(Ot.photos({ limit: Se, ...t(ye), ...S || {} }));
    return t(me).length && $ === t(Ee) && b(me, ip(t(me), Ze.photos.map(Xr)), !0), Ze;
  }
  const ze = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Be(S, $, Se, Ze = !1) {
    if (t(a) === "grid") {
      if (t(se) && !t(de)) {
        if (Ze && t(Q) !== null) {
          const mt = t(ue)?.itemsBetween(t(Q), Se) ?? [];
          b(me, Es(t(me), mt.map(Xr), !bt(S)), !0);
        } else
          b(me, pl(t(me), Xr(S)), !0);
        b(Q, Se, !0);
        return;
      }
      Ye(S, $, Se);
      return;
    }
    Ge(() => Ot.revealOrigin(S.id));
  }
  function Ye(S, $, Se) {
    b(
      U,
      {
        name: S.k ?? null,
        frames: ze(S),
        cover: S.id,
        origin: $ && Zp($),
        prints: $ ? Qp($) : /* @__PURE__ */ new Map(),
        at: Se,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const bt = (S) => t(me).some(($) => $.key === ns(S));
  function Mt(S, $) {
    ve = {
      from: t(me),
      adding: S === null || !bt(S)
    }, $ !== null && b(Q, $, !0);
  }
  function Et(S) {
    b(me, Es(ve.from, S.map(Xr), ve.adding), !0);
  }
  function Ft() {
    ve = null;
  }
  function Vt() {
    b(me, [], !0), b(Q, null);
  }
  function tn() {
    const S = t(me);
    Vt(), !(S.length < 2) && dt("Selection cleared", {
      undo: () => {
        b(se, !0), b(me, S, !0);
      }
    });
  }
  function kt(S, $) {
    b(se, !0), b(me, pl(t(me), Xr(S)), !0), b(Q, $, !0);
  }
  async function Yt(S, $ = !1) {
    const Se = t(Ee), { from: Ze, items: mt } = await t(ue)?.dayAround(S) ?? { from: S, items: [] };
    !mt.length || Se !== t(Ee) || (b(se, !0), b(me, Es(t(me), mt.map(Xr), $ || !mt.every(bt)), !0), b(Q, Ze, !0));
  }
  function Tt(S, $, Se) {
    Se || t(se) ? Yt($) : S && Mn({ day: S }, $);
  }
  const At = /* @__PURE__ */ I(() => t(U) !== null && Rs(t(U).at, -1, t(_e).count, t(_e).exhausted) !== null), ne = /* @__PURE__ */ I(() => t(U) !== null && Rs(t(U).at, 1, t(_e).count, t(_e).exhausted) !== null), De = 120;
  let Ke = !1, vt = 0;
  async function qt(S, $ = !1) {
    const Se = performance.now();
    if (!t(U) || Ke || $ && Se - vt < De) return;
    const Ze = Rs(t(U).at, S, t(_e).count, t(_e).exhausted);
    if (Ze !== null) {
      vt = Se, Ke = !0;
      try {
        const mt = await t(te)?.walkTo(Ze);
        if (!mt || !t(U)) return;
        Ye(mt.item, mt.tile, Ze), t(U).still = !0;
      } finally {
        Ke = !1;
      }
    }
  }
  Lt(() => {
    const S = t(U)?.at;
    if (S === void 0) return;
    const $ = setTimeout(
      () => {
        for (const Se of [S + 1, S - 1]) {
          const Ze = Se >= 0 && Se < t(_e).count ? t(te)?.tileAt(Se)?.item : null;
          Ze && (new Image().src = `/d/${Ze.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout($);
  });
  async function nn() {
    const S = t(U)?.at ?? null;
    b(U, null), await Rr(), S !== null && t(te)?.focusTile(S);
  }
  function En(S) {
    Ge(() => Ot.revealPhoto(S.id));
  }
  let E = /* @__PURE__ */ X(!1);
  async function q(S) {
    if (t(E)) return !1;
    b(E, !0);
    try {
      return await Ge(async () => (await Ot.fixStack(S), !0)) ? (t(
        de
        // hidden, so it waits until it is shown
      ) && t(ue)?.refresh(), await t(te)?.refresh(), !0) : !1;
    } finally {
      b(E, !1);
    }
  }
  async function Y(S, $) {
    const { frames: Se, cover: Ze, taken: mt } = t(U), sn = S === "cover" ? ah(Se, $) : S === "remove" ? sh($) : oh(Se, mt);
    if (!await q(sn) || (dt(S === "reset" && Se.length === 1 ? "Put back in its stack" : re[S]), !t(U))) return;
    const gn = S === "remove" ? Se.filter((Nn) => Nn.id !== $.id) : Se, It = S === "cover" ? $ : gn.find((Nn) => Nn.id === Ze) ?? gn[0], Rt = await t(te)?.indexOf(It.id) ?? -1;
    if (!t(U)) return;
    if (Rt < 0) {
      b(U, null);
      return;
    }
    const { item: mn, tile: xr } = t(te).tileAt(Rt);
    Ye(mn, xr, Rt), t(U).still = !0, t(U).taken = S === "remove" ? [...mt, $.s] : S === "reset" ? [] : mt;
  }
  const re = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function he() {
    const [S] = t(me)[0].ids, { photos: $ } = t(W);
    if (!await q(rh(t(me)))) return;
    Vt(), dt(`Stacked ${lt($)} photos`);
    const Se = await t(ue)?.indexOf(S) ?? -1;
    Se >= 0 && t(ue).flash(Se);
  }
  function le(S, $, Se, Ze, mt) {
    b(Ae, { item: S, tile: $, at: Se, x: Ze, y: mt }, !0);
  }
  function He() {
    const S = t(Ae)?.at ?? null;
    b(Ae, null), S !== null && t(te)?.focusTile(S);
  }
  function gt({ item: S, tile: $, at: Se }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ye(S, $, Se)
      },
      ...t(de) ? [] : [
        {
          label: "Same day",
          run: () => Mn({ photo: S.id }, Se)
        }
      ],
      { label: "Show in folder", run: () => En(S) },
      ...t(de) ? [] : [
        {
          label: bt(S) ? "Deselect" : "Select",
          run: () => kt(S, Se)
        }
      ],
      ...!t(de) && t(B) && t(V) ? [{ label: "Select whole day", run: () => Yt(Se, !0) }] : []
    ];
  }
  const Ut = (S) => Ot.day({ photo: S, ...t(oe) }).catch(() => null), Bt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Tn(S, $) {
    const Se = await Ge(() => Ot.day({ ...S, ...t(oe) }), $);
    return Se && !Se.day && dt("That photo has no date, so it is not in any day"), Se?.day ? Se : null;
  }
  let cn = null;
  async function Mn(S, $) {
    const Se = await Tn(S, () => Mn(S, $));
    if (!Se || t(de)) return;
    const Ze = S.photo ?? null;
    b(U, null), cn = $, history.pushState({ photo: Ze, entered: !0 }, "", Bt(Se.day)), b(de, { ...Se, photo: Ze }, !0);
  }
  async function yr(S) {
    const $ = await Tn({ day: S }, () => yr(S));
    !$ || !t(de) || (history.replaceState({ ...history.state, photo: null }, "", Bt($.day)), b(de, { ...$, photo: null }, !0));
  }
  function ht() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Bt(null)), Jt();
  }
  async function Jt() {
    b(U, null), b(Ae, null), t(de) && (b(de, null), await Rr(), cn !== null && t(ue)?.flash(cn), cn = null);
  }
  async function Ur() {
    const S = new URLSearchParams(location.search).get("day"), $ = S ? await Tn({ day: S }, Ur) : null;
    if (!$) {
      Jt();
      return;
    }
    b(U, null), b(Ae, null), b(de, { ...$, photo: history.state?.photo ?? null }, !0);
  }
  Sn(Ur), Lt(() => {
    const S = t(de)?.photo, $ = t(ie);
    !S || !$ || on(async () => {
      const Se = await $.indexOf(S);
      Se < 0 || t(de)?.photo !== S || (await $.walkTo(Se), $.flash(Se));
    });
  });
  const Na = (S) => pt(Ot.photos({ limit: 500, ...t(pe), ...S || {} }));
  async function Ki() {
    const { photos: S } = t(W);
    try {
      await navigator.clipboard.writeText(fp(
        {
          stacking: t(O),
          sort: t(z),
          filters: t(D)
        },
        t(me)
      )), dt(`Copied the ${S === 1 ? "id" : "ids"} of ${lt(S)} ${S === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        M,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Yi(S) {
    S.key !== "Escape" || t(a) !== "grid" || t(U) || t(Ae) || document.querySelector(".popover") || (t(de) ? ht() : t(me).length ? tn() : b(se, !1));
  }
  Lt(() => {
    document.title = t(de) ? `${Tr(t(de).day)} · Photos` : t(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var wo = t1();
  _t("popstate", an, Ur), _t("keydown", an, Yi, !0);
  var yo = Je(wo);
  {
    var Ui = (S) => {
      {
        let $ = /* @__PURE__ */ I(() => t(B) ? t(V) : null), Se = /* @__PURE__ */ I(() => t(O).on && t(me).length > 1 ? he : null);
        Jv(S, {
          get facets() {
            return t(K);
          },
          get filters() {
            return t(D);
          },
          get sort() {
            return t(z);
          },
          get byDay() {
            return t($);
          },
          get stacking() {
            return t(O);
          },
          get total() {
            return t(_e).total;
          },
          get tiles() {
            return t(_e).tiles;
          },
          get stacked() {
            return t(_e).stacked;
          },
          get loading() {
            return t(_e).loading;
          },
          get day() {
            return t(de);
          },
          onday: yr,
          onleaveday: ht,
          get selecting() {
            return t(se);
          },
          get selectedTally() {
            return t(W);
          },
          onfilter: N,
          onsort: (Ze) => b(z, Ze, !0),
          onbyday: (Ze) => b(V, dd(Ze), !0),
          onstack: (Ze) => b(O, sl(Ze), !0),
          onclear: () => b(D, {}, !0),
          onselecting: (Ze) => {
            b(se, Ze, !0), Ze || tn();
          },
          oncopy: Ki,
          get onstackthese() {
            return t(Se);
          },
          get fixing() {
            return t(E);
          },
          ondeselect: tn,
          ontriage: () => b(a, "triage")
        });
      }
    };
    J(yo, (S) => {
      t(a) === "grid" && S(Ui);
    });
  }
  var xo = p(yo, 2);
  {
    var Wi = (S) => {
      Ig(S, {});
    };
    J(xo, (S) => {
      r && S(Wi);
    });
  }
  var us = p(xo, 2);
  let ko;
  var So = f(us);
  {
    var Gi = (S) => {
      var $ = Yg(), Se = f($), Ze = p(Se, 4);
      ct(Ze, 21, () => nl, Gn, (rn, bn, $n) => {
        var Nt = Dg();
        let _n;
        var Hn = f(Nt), dr = f(Hn), Zt = p(Hn, 1, !0);
        j(() => {
          _n = je(Nt, 1, "nav svelte-1n46o8q", null, _n, { on: $n === t(s) }), ge(Nt, "aria-current", $n === t(s) ? "page" : void 0), C(dr, t(bn).id), C(Zt, t(bn).title);
        }), Z("click", Nt, () => b(s, $n, !0)), w(rn, Nt);
      });
      var mt = p(Ze, 2);
      {
        var sn = (rn) => {
          var bn = jg(), $n = f(bn);
          j(() => C($n, t(ce).picker)), w(rn, bn);
        };
        J(mt, (rn) => {
          t(ce).picker && rn(sn);
        });
      }
      var gn = p(mt, 2);
      {
        var It = (rn) => {
          var bn = Kg(), $n = Je(bn);
          {
            var Nt = (Zt) => {
              var un = Bg(), dn = f(un);
              {
                var Kn = (tr) => {
                  var nr = zg(), fn = Je(nr), rr = /* @__PURE__ */ I(() => Te.bind(null, !0)), va = p(fn, 2), ha = f(va);
                  j(() => C(ha, `in ${t(o) ?? ""}`)), Z("click", fn, function(...pa) {
                    t(rr)?.apply(this, pa);
                  }), w(tr, nr);
                }, er = (tr) => {
                  var nr = qg(), fn = Je(nr), rr = f(fn), va = p(fn, 2);
                  {
                    var ha = (pa) => {
                      var sc = Fg();
                      w(pa, sc);
                    };
                    J(va, (pa) => {
                      t(l)[0]?.scope === "whole inventory" && pa(ha);
                    });
                  }
                  j(() => C(rr, t(ce).relive)), Z("click", fn, () => st(!0)), w(tr, nr);
                };
                J(dn, (tr) => {
                  t(ce).drill && t(o) ? tr(Kn) : tr(er, -1);
                });
              }
              w(Zt, un);
            };
            J($n, (Zt) => {
              (t(ce).drill && t(o) || t(ce).relive) && Zt(Nt);
            });
          }
          var _n = p($n, 2);
          {
            var Hn = (Zt) => {
              var un = Hg();
              w(Zt, un);
            };
            J(_n, (Zt) => {
              t(k) && Zt(Hn);
            });
          }
          var dr = p(_n, 2);
          {
            let Zt = /* @__PURE__ */ I(() => t(h)?.rules ?? []);
            ug(dr, {
              get rows() {
                return t(l);
              },
              get screen() {
                return t(ce);
              },
              get root() {
                return t(o);
              },
              get checked() {
                return t(u);
              },
              get rules() {
                return t(Zt);
              },
              get picked() {
                return t(i);
              },
              onpick: F,
              oncheck: T
            });
          }
          w(rn, bn);
        };
        J(gn, (rn) => {
          t(we) && rn(It);
        });
      }
      var Rt = p(gn, 2);
      {
        var mn = (rn) => {
          Tg(rn, {
            get root() {
              return ca;
            },
            get version() {
              return t(L);
            },
            get excludedDirs() {
              return t(Le);
            },
            get picked() {
              return t(i);
            },
            get busy() {
              return t(x);
            },
            onload: (bn) => Ge(() => Ot.tree(bn)),
            onpick: F,
            onexclude: qe
          });
        };
        J(Rt, (rn) => {
          t(ce).tree && rn(mn);
        });
      }
      var xr = p(Rt, 2);
      {
        let rn = /* @__PURE__ */ I(() => t(h)?.rules ?? []), bn = /* @__PURE__ */ I(() => t(h)?.unmatched ?? null);
        lp(xr, {
          get rules() {
            return t(rn);
          },
          get unmatched() {
            return t(bn);
          },
          get busy() {
            return t(x);
          },
          ondelete: Re,
          onmove: Ie
        });
      }
      var Nn = p(xr, 2);
      Qh(Nn, { oncomplete: We }), Z("click", Se, () => b(a, "grid")), w(S, $);
    };
    J(So, (S) => {
      t(a) === "triage" && S(Gi);
    });
  }
  var Xi = p(So, 2), Eo = f(Xi);
  {
    var Vi = (S) => {
      var $ = Jg(), Se = Je($), Ze = f(Se), mt = p(Se, 2), sn = f(mt), gn = p(mt, 2);
      iv(gn, {
        get counts() {
          return t(h);
        },
        get files() {
          return t(m);
        },
        get filesAt() {
          return t(_);
        },
        get stale() {
          return t(y);
        },
        get busy() {
          return t(g);
        },
        onfiles: ut
      });
      var It = p(gn, 2);
      {
        var Rt = (Nt) => {
          Bh(Nt, {});
        };
        J(It, (Nt) => {
          t(ce).name === "dimensions" && Nt(Rt);
        });
      }
      var mn = p(It, 2);
      {
        var xr = (Nt) => {
          var _n = Ug(), Hn = f(_n), dr = f(Hn), Zt = p(Hn, 2), un = f(Zt);
          {
            var dn = (fn) => {
              var rr = Qt("Already excluded.");
              w(fn, rr);
            }, Kn = (fn) => {
              var rr = Qt();
              j(
                (va, ha) => C(rr, `Saves ${va ?? ""} exclude ${t(xe).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ha ?? ""}`),
                [
                  () => lt(t(xe).length),
                  () => t(xe).length < t(u).size ? ` ${lt(t(u).size - t(xe).length)} already excluded.` : ""
                ]
              ), w(fn, rr);
            };
            J(un, (fn) => {
              t(xe).length ? fn(Kn, -1) : fn(dn);
            });
          }
          var er = p(Zt, 2), tr = f(er), nr = p(er, 2);
          j(
            (fn, rr) => {
              C(dr, `${fn ?? ""} ticked`), er.disabled = t(x) || !t(xe).length, C(tr, rr), nr.disabled = t(x);
            },
            [
              () => lt(t(u).size),
              () => t(x) ? "Saving…" : `Exclude ${lt(t(xe).length)}`
            ]
          ), Z("click", er, ee), Z("click", nr, G), w(Nt, _n);
        };
        J(mn, (Nt) => {
          t(u).size && Nt(xr);
        });
      }
      var Nn = p(mn, 2);
      {
        let Nt = /* @__PURE__ */ I(() => t(v) === t(c) ? t(h) : null);
        np(Nn, {
          get candidate() {
            return t(c);
          },
          get screen() {
            return t(ce);
          },
          get saving() {
            return t(x);
          },
          get counts() {
            return t(Nt);
          },
          get busy() {
            return t(g);
          },
          onedit: ke,
          onconfirm: Fe,
          onclear: Te
        });
      }
      var rn = p(Nn, 2);
      {
        var bn = (Nt) => {
          var _n = Wg(), Hn = f(_n), dr = f(Hn);
          {
            var Zt = (dn) => {
              var Kn = Qt("No kept files match.");
              w(dn, Kn);
            }, un = (dn) => {
              var Kn = Qt();
              j((er) => C(Kn, `${er ?? ""} files${t(A).loading ? " · loading…" : ""}`), [() => lt(t(A).total ?? t(A).count)]), w(dn, Kn);
            };
            J(dr, (dn) => {
              t(A).exhausted && !t(A).count ? dn(Zt) : dn(un, -1);
            });
          }
          w(Nt, _n);
        }, $n = (Nt) => {
          var _n = Vg(), Hn = f(_n);
          {
            var dr = (un) => {
              var dn = Gg();
              w(un, dn);
            }, Zt = (un) => {
              var dn = Xg(), Kn = Je(dn), er = f(Kn), tr = p(Kn, 2), nr = f(tr);
              j(() => {
                C(er, `${t(ce).prompt ?? ""} on the left`), C(nr, `Its files appear here${t(ce).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w(un, dn);
            };
            J(Hn, (un) => {
              t(ce).sheet === !1 ? un(dr) : un(Zt, -1);
            });
          }
          w(Nt, _n);
        };
        J(rn, (Nt) => {
          t(Ne) ? Nt(bn) : Nt($n, -1);
        });
      }
      j(() => {
        C(Ze, t(ce).title), C(sn, t(ce).blurb);
      }), w(S, $);
    };
    J(Eo, (S) => {
      t(a) === "triage" && S(Vi);
    });
  }
  var To = p(Eo, 2);
  {
    var Ji = (S) => {
      var $ = Zn(), Se = Je($);
      qs(Se, () => t(a), (Ze) => {
        {
          let mt = /* @__PURE__ */ I(() => t(a) === "grid" ? null : t(h)?.page_paths ?? null), sn = /* @__PURE__ */ I(() => t(a) === "triage"), gn = /* @__PURE__ */ I(() => t(a) === "grid" && t(se)), It = /* @__PURE__ */ I(() => t(a) === "grid" ? t(H) : "plain"), Rt = /* @__PURE__ */ I(() => !t(de)), mn = /* @__PURE__ */ I(() => t(a) === "grid" && t(B) ? t(z) : null), xr = /* @__PURE__ */ I(() => t(a) === "grid" ? le : null);
          pn(
            Tl(Ze, {
              get key() {
                return t(Ee);
              },
              fetchPage: et,
              get total() {
                return t(mt);
              },
              get triage() {
                return t(sn);
              },
              get excludedDirs() {
                return t(Le);
              },
              get selecting() {
                return t(gn);
              },
              get selectedKeys() {
                return t(be);
              },
              get look() {
                return t(It);
              },
              get active() {
                return t(Rt);
              },
              get dated() {
                return t(mn);
              },
              get byDay() {
                return t(V);
              },
              onDay: Tt,
              get onMenu() {
                return t(xr);
              },
              onActivate: Be,
              onOverride: $e,
              onExcludeFolder: Qe,
              onSweepStart: Mt,
              onSweepMove: Et,
              onSweepEnd: Ft,
              onState: (Nn) => b(A, { ...t(A), ...rt(Nn) }, !0)
            }),
            (Nn) => b(ue, Nn, !0),
            () => t(ue)
          );
        }
      }), w(S, $);
    };
    J(To, (S) => {
      (t(Ne) || t(a) === "grid") && S(Ji);
    });
  }
  var Mo = p(To, 2);
  {
    var Zi = (S) => {
      var $ = e1(), Se = f($);
      {
        var Ze = (It) => {
          var Rt = Zg(), mn = p(Je(Rt), 2);
          Z("click", mn, ht), w(It, Rt);
        }, mt = (It) => {
          var Rt = Qg(), mn = p(Je(Rt), 2);
          Z("click", mn, () => b(D, {}, !0)), w(It, Rt);
        }, sn = /* @__PURE__ */ I(() => Object.values(t(D)).some((It) => It.length)), gn = (It) => {
          var Rt = $g(), mn = p(Je(Rt), 2);
          Z("click", mn, () => location.assign("/add")), w(It, Rt);
        };
        J(Se, (It) => {
          t(de) ? It(Ze) : t(sn) ? It(mt, 1) : It(gn, -1);
        });
      }
      w(S, $);
    };
    J(Mo, (S) => {
      t(a) === "grid" && t(_e).total === 0 && !t(_e).loading && S(Zi);
    });
  }
  var Qi = p(Mo, 2);
  {
    var $i = (S) => {
      {
        let $ = /* @__PURE__ */ I(() => JSON.stringify(t(pe)));
        pn(
          Tl(S, {
            get key() {
              return t($);
            },
            fetchPage: Na,
            get look() {
              return t(H);
            },
            onMenu: le,
            onActivate: Be,
            onState: (Se) => b(fe, { ...t(fe), ...rt(Se) }, !0)
          }),
          (Se) => b(ie, Se, !0),
          () => t(ie)
        );
      }
    };
    J(Qi, (S) => {
      t(de) && S($i);
    });
  }
  var Ao = p(us, 2);
  {
    var ec = (S) => {
      {
        let $ = /* @__PURE__ */ I(() => t(de) ? null : (Se) => Mn({ photo: Se }, t(U).at));
        Dh(S, {
          get frames() {
            return t(U).frames;
          },
          get cover() {
            return t(U).cover;
          },
          get origin() {
            return t(U).origin;
          },
          get prints() {
            return t(U).prints;
          },
          get name() {
            return t(U).name;
          },
          get still() {
            return t(U).still;
          },
          get fixing() {
            return t(E);
          },
          onfix: Y,
          caption: Ut,
          get onsameday() {
            return t($);
          },
          get back() {
            return t(At);
          },
          get forward() {
            return t(ne);
          },
          onstep: qt,
          onreveal: En,
          onclose: nn
        });
      }
    };
    J(Ao, (S) => {
      t(U) && S(ec);
    });
  }
  var Ro = p(Ao, 2);
  {
    var tc = (S) => {
      {
        let $ = /* @__PURE__ */ I(() => gt(t(Ae)));
        xi(S, {
          get x() {
            return t(Ae).x;
          },
          get y() {
            return t(Ae).y;
          },
          get items() {
            return t($);
          },
          onclose: He
        });
      }
    };
    J(Ro, (S) => {
      t(Ae) && S(tc);
    });
  }
  var Po = p(Ro, 2);
  let Co;
  var Lo = f(Po);
  {
    var nc = (S) => {
      {
        let $ = /* @__PURE__ */ I(() => t(M)?.text), Se = /* @__PURE__ */ I(() => t(M)?.retries.size ? { label: "Try again", run: Ve } : null);
        Ml(S, {
          error: !0,
          get text() {
            return t($);
          },
          get action() {
            return t(Se);
          },
          onclose: () => b(M, null)
        });
      }
    };
    J(Lo, (S) => {
      t(M) && S(nc);
    });
  }
  var rc = p(Lo, 2);
  {
    var ac = (S) => {
      var $ = Zn(), Se = Je($);
      qs(Se, () => t(R), (Ze) => {
        {
          let mt = /* @__PURE__ */ I(() => t(R)?.text), sn = /* @__PURE__ */ I(() => t(R)?.undo ? { label: "Undo", run: t(R).undo } : null);
          Ml(Ze, {
            get text() {
              return t(mt);
            },
            get action() {
              return t(sn);
            },
            onclose: () => b(R, null)
          });
        }
      }), w(S, $);
    };
    J(rc, (S) => {
      t(R) && S(ac);
    });
  }
  j(() => {
    ko = je(us, 1, "shell", null, ko, { bare: t(a) === "grid" }), Co = je(Po, 1, "status", null, Co, {
      beside: t(a) === "triage",
      above: t(a) === "grid" && (t(U) || t(se) && !t(de))
    });
  }), w(e, wo), xt();
}
Ct(["click"]);
af();
po();
const Hi = new URLSearchParams(location.search).get("dates") ?? "";
Pn.tiles = uh[Hi] ?? null;
Pn.tiles && document.documentElement.classList.add("datetiles", Hi);
Nu(location.pathname === "/add" ? rv : n1, { target: document.getElementById("app") });
